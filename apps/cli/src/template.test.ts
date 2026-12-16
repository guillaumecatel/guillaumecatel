import { afterAll, afterEach, expect, spyOn, test } from 'bun:test'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import {
  createProject,
  download,
  lastVersion,
  removeDownloads,
} from './template'

const directory = await mkdtemp(join(tmpdir(), 'guillaumecatel-test-'))
afterAll(() => rm(directory, { recursive: true, force: true }))

test('goes on after a step that is skipped', async () => {
  await Bun.write(
    join(directory, 'scripts/template/index.ts'),
    `console.log('[1/2] files: somewhere')
console.log('[2/2] skills: a command')
console.log('a line')
console.error('[skipped] skills: run it again later')`,
  )
  const steps: string[] = []
  const skipped: string[] = []
  const lines: string[] = []
  const { done } = createProject(
    { directory, themes: [], locales: [], parts: [] },
    {
      name: 'atelier',
      directory: join(directory, 'atelier'),
      scope: '@atelier',
      author: 'Ada Lovelace',
      email: 'ada@example.com',
      website: 'https://example.com',
      themes: ['bauhaus'],
      locales: ['en'],
      parts: [],
    },
    {
      step: ({ id }) => steps.push(id),
      skip: (id) => skipped.push(id),
      line: (text) => lines.push(text),
    },
  )
  expect(await done).toBe(true)
  expect(steps).toEqual(['files', 'skills'])
  expect(skipped).toEqual(['skills'])
  expect(lines).toEqual(['a line'])
})

test('gives its version to a template that takes it', async () => {
  await Bun.write(
    join(directory, 'scripts/template/index.ts'),
    "console.log(Bun.argv.filter((arg) => arg.startsWith('--version')).join() || 'none')",
  )
  const argsOf = async (options?: string[]) => {
    const lines: string[] = []
    const { done } = createProject(
      {
        directory,
        themes: [],
        locales: [],
        parts: [],
        commit: 'abc123',
        version: 'v0.2.0',
        options,
      },
      {
        name: 'atelier',
        directory: join(directory, 'atelier'),
        scope: '@atelier',
        author: 'Ada Lovelace',
        email: 'ada@example.com',
        website: 'https://example.com',
        themes: ['bauhaus'],
        locales: ['en'],
        parts: [],
      },
      { step() {}, skip() {}, line: (text) => lines.push(text) },
    )
    await done
    return lines
  }
  expect(await argsOf(['commit', 'version'])).toEqual(['--version=v0.2.0'])
  // `v0.1.0` does not list its options, and stops on one it does not know.
  expect(await argsOf()).toEqual(['none'])
})

test('takes the highest version, not a preview', () => {
  const tags = ['v0.9.0', 'v0.10.0', 'v1.0.0-beta.0', 'cli-3.0.0', 'v0.2.0']
  expect(
    lastVersion(tags.map((name) => ({ name, commit: { sha: name } })))?.name,
  ).toBe('v0.10.0')
  expect(lastVersion([])).toBeUndefined()
})

afterEach(() => removeDownloads())

test('downloads the template', async () => {
  const source = join(directory, 'repository-main')
  await Bun.write(join(source, 'README.md'), '# Template')
  const archive = join(directory, 'archive.tar.gz')
  Bun.spawnSync(['tar', '-czf', archive, '-C', directory, 'repository-main'])

  using server = Bun.serve({
    port: 0,
    fetch: ({ url }) =>
      url.includes('/tags')
        ? Response.json([{ name: 'v0.1.0', commit: { sha: 'abc123' } }])
        : new Response(Bun.file(archive)),
  })
  const { fetch } = globalThis
  const mock = spyOn(globalThis, 'fetch').mockImplementation(((
    url: string,
    init?: RequestInit,
  ) => fetch(new URL(new URL(url).pathname, server.url), init)) as typeof fetch)
  try {
    const { directory: root, commit, version } = await download()
    expect({ commit, version }).toEqual({ commit: 'abc123', version: 'v0.1.0' })
    expect(await Bun.file(join(root, 'README.md')).text()).toBe('# Template')
  } finally {
    mock.mockRestore()
  }
})
