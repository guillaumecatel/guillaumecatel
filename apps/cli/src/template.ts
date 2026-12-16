import { existsSync } from 'node:fs'
import { mkdtemp, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

import { CARD } from './identity'

/** What `bun run template --list` says of a version of the template. */
export interface Offer {
  themes: string[]
  locales: string[]
  parts: { name: string; description: string }[]
  /** What the command accepts. `v0.1.0` does not say it. */
  options?: string[]
}
export interface Template extends Offer {
  directory: string
  commit?: string
  /** Tag of the version, when it is downloaded. */
  version?: string
}
export interface Project {
  name: string
  directory: string
  scope: string
  author: string
  email: string
  website: string
  themes: string[]
  locales: string[]
  parts: string[]
}
export interface Step {
  index: number
  count: number
  id: string
}

const COMMAND = 'scripts/template/index.ts'
const downloads: string[] = []

/** The repository the CLI runs from, while it is developed. */
const checkout = () => {
  const root = join(import.meta.dir, '../../..')
  return existsSync(join(root, COMMAND)) ? root : undefined
}

interface Tag {
  name: string
  commit: { sha: string }
}

/** The highest version among the tags, without the previews (`v1.0.0-beta.0`). */
export const lastVersion = (tags: Tag[]) =>
  tags
    .filter(({ name }) => /^v\d+\.\d+\.\d+$/.test(name))
    .sort((a, b) => Bun.semver.order(b.name.slice(1), a.name.slice(1)))
    .at(0)

/** The last version of the template, in a temporary folder. */
export async function download(): Promise<{
  directory: string
  commit: string
  version: string
}> {
  const get = async (url: string) => {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'guillaumecatel-cli' },
      signal: AbortSignal.timeout(120_000),
    })
    if (!response.ok) throw new Error(`${response.status} ${url}`)
    return response
  }
  const tags = `https://api.github.com/repos/${CARD.repository}/tags?per_page=100`
  const last = lastVersion((await (await get(tags)).json()) as Tag[])
  if (!last) throw new Error(`No version: ${tags}`)
  const { sha } = last.commit
  const directory = await mkdtemp(join(tmpdir(), 'guillaumecatel-'))
  downloads.push(directory)
  const archive = join(directory, 'template.tar.gz')
  const response = await get(
    `https://codeload.github.com/${CARD.repository}/tar.gz/${sha}`,
  )
  // Read first: given the response itself, `Bun.write` never ends in some
  // versions of Bun (1.3.14, 1.4.0), not even when the signal times out.
  await Bun.write(archive, await response.arrayBuffer())
  const { exitCode, stderr } = Bun.spawnSync(
    ['tar', '-xzf', 'template.tar.gz', '--strip-components=1'],
    { cwd: directory },
  )
  if (exitCode !== 0) throw new Error(stderr.toString())
  await rm(archive)
  return { directory, commit: sha, version: last.name }
}

/**
 * Finds the template: the folder given, the repository the CLI is in, or the
 * last version on GitHub. Each version brings the code that copies it.
 */
export async function findTemplate(from?: string): Promise<Template> {
  const local = from ? resolve(from) : checkout()
  const source = local ? { directory: local } : await download()
  const child = Bun.spawnSync([process.execPath, COMMAND, '--list'], {
    cwd: source.directory,
  })
  if (child.exitCode !== 0) throw new Error(child.stderr.toString().trim())
  return { ...source, ...(JSON.parse(child.stdout.toString()) as Offer) }
}

export const removeDownloads = () =>
  Promise.all(
    downloads.map((path) => rm(path, { recursive: true, force: true })),
  )

export async function isFree(directory: string) {
  return !existsSync(directory) || (await readdir(directory)).length === 0
}

/** Creates the project, and tells its steps and the lines it prints. */
export function createProject(
  template: Template,
  project: Project,
  on: {
    step(step: Step): void
    /** A step that failed without stopping the others. */
    skip(id: string): void
    line(text: string): void
  },
) {
  const { name, scope, author, email, website } = project
  const repository = `https://github.com/${name}/${name}`
  const without = template.parts
    .map((part) => part.name)
    .filter((part) => !project.parts.includes(part))
  const options = {
    name,
    scope,
    author,
    email,
    website,
    repository,
    themes: project.themes.join(),
    locales: project.locales.join(),
    without: without.join(),
    ...(template.commit && { commit: template.commit }),
    // An option it does not know would stop the command of an older version.
    ...(template.version &&
      template.options?.includes('version') && { version: template.version }),
  }
  const child = Bun.spawn(
    [
      process.execPath,
      COMMAND,
      resolve(project.directory),
      ...Object.entries(options).map(([key, value]) => `--${key}=${value}`),
    ],
    {
      cwd: template.directory,
      stdin: 'ignore',
      stdout: 'pipe',
      stderr: 'pipe',
      env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0' },
    },
  )
  const read = async (stream: ReadableStream<Uint8Array>) => {
    const decoder = new TextDecoder()
    let rest = ''
    for await (const chunk of stream) {
      const lines = (rest + decoder.decode(chunk, { stream: true })).split(
        /[\r\n]+/,
      )
      rest = lines.pop() ?? ''
      for (const line of lines) tell(line)
    }
    tell(rest)
  }
  const tell = (line: string) => {
    const text = Bun.stripANSI(line).trim()
    const [, index, count, id] = /^\[(\d+)\/(\d+)\] (\w+)/.exec(text) ?? []
    const [, skipped] = /^\[skipped\] (\w+)/.exec(text) ?? []
    if (id) on.step({ index: Number(index), count: Number(count), id })
    else if (skipped) on.skip(skipped)
    else if (text) on.line(text)
  }
  return {
    done: Promise.all([read(child.stdout), read(child.stderr)]).then(
      async () => (await child.exited) === 0,
    ),
    stop: () => child.kill(),
  }
}
