/**
 * Creates a project from this repository: the files of `template.config.ts`,
 * under the names, in the languages and with the themes of the project.
 * Nothing is installed: `index.ts` is the command, and the CLI will be another.
 */
import { existsSync, lstatSync } from 'node:fs'
import {
  lstat,
  mkdir,
  readdir,
  readFile,
  readlink,
  symlink,
  writeFile,
} from 'node:fs/promises'
import { dirname, join } from 'node:path'

import config from '../../template.config'
import { applyBlocks, type Holds } from './blocks'
import { type Identity, identityErrors, renamer } from './identity'

export interface Choices {
  identity: Identity
  /** Languages, the base one first. */
  locales: string[]
  /** Themes, the default one first. */
  themes: string[]
  /** Parts of `template.config.ts` to include. */
  parts: string[]
  /** Commit of the template, when this is a download without its history. */
  commit?: string
  /** Its tag, with `commit`. */
  version?: string
}

interface Json {
  [key: string]: unknown
}
interface Manifest extends Json {
  name: string
  version?: string
  workspaces?: string[]
  scripts?: Record<string, string>
  exports?: Json
  devDependencies?: Record<string, string>
}

const RESOLVER = 'packages/design-tokens/src/tokens.resolver.json'
const INLANG = 'project.inlang/settings.json'
/** Messages of the example applications, by part: `examples.<key>`. */
const EXAMPLE_MESSAGES: Record<string, string> = {
  tonal: 'music-streaming-app',
}

const root = join(import.meta.dir, '../..')
const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`
const readJson = async <T = Json>(path: string) =>
  JSON.parse(await readFile(join(root, path), 'utf8')) as T

const matches = (globs: string[]) => {
  const patterns = globs.map((glob) => new Bun.Glob(glob))
  return (file: string) => patterns.some((pattern) => pattern.match(file))
}

/** What this repository offers to choose from, in its order. */
export async function available() {
  const { modifiers } = await readJson<{
    modifiers: { theme: { contexts: Json } }
  }>(RESOLVER)
  const { baseLocale, locales } = await readJson<{
    baseLocale: string
    locales: string[]
  }>(INLANG)
  return {
    themes: Object.keys(modifiers.theme.contexts),
    locales: [baseLocale, ...locales.filter((name) => name !== baseLocale)],
    parts: Object.keys(config.parts),
  }
}
export type Available = Awaited<ReturnType<typeof available>>

export function choiceErrors(choices: Choices, offered: Available) {
  const errors = identityErrors(choices.identity)
  for (const field of ['themes', 'locales', 'parts'] as const) {
    const unknown = choices[field].filter((n) => !offered[field].includes(n))
    if (unknown.length) {
      errors.push(
        `${field}: no ${unknown.join(', ')} (${offered[field].join(', ')})`,
      )
    }
    if (field !== 'parts' && !choices[field].length) {
      errors.push(`${field}: choose at least one`)
    }
  }
  return errors
}

/**
 * The files of Git, with those not committed yet. A download of the repository
 * has no history, and only holds those files.
 */
export function repositoryFiles() {
  if (!existsSync(join(root, '.git'))) {
    const paths = new Bun.Glob('**/*').scanSync({
      cwd: root,
      dot: true,
      // A link to a folder is a file for Git.
      onlyFiles: false,
      followSymlinks: false,
    })
    return [...paths].filter(
      (path) => !lstatSync(join(root, path)).isDirectory(),
    )
  }
  const { stdout } = Bun.spawnSync(
    ['git', 'ls-files', '-z', '--cached', '--others', '--exclude-standard'],
    { cwd: root },
  )
  const files = stdout.toString().split('\0').filter(Boolean)
  return [...new Set(files)].filter((file) => existsSync(join(root, file)))
}

/**
 * The screenshots of the stories only hold for the themes and the base language
 * they were taken in: otherwise the project takes its own.
 */
const keepsBaselines = ({ themes, locales }: Choices, offered: Available) =>
  themes.join() === offered.themes.join() && locales[0] === offered.locales[0]

/** The files a project takes. */
export function selectFiles(
  files: string[],
  choices: Choices,
  offered: Available,
) {
  const { themes, locales, parts } = choices
  const without = (names: string[], chosen: string[]) =>
    names.filter((name) => !chosen.includes(name))
  const left = matches([
    ...config.stays,
    config.changelogs,
    ...without(offered.parts, parts).flatMap(
      (part) => config.parts[part]?.files ?? [],
    ),
    ...without(offered.themes, themes).map(
      (theme) => `packages/design-tokens/src/themes/${theme}/**`,
    ),
    ...without(offered.locales, locales).map(
      (locale) => `translations/${locale}.json`,
    ),
    ...config.needs
      .filter(
        (need) =>
          without(need.themes ?? [], themes).length ||
          (need.baseLocale && need.baseLocale !== locales[0]),
      )
      .flatMap((need) => need.files),
    ...(keepsBaselines(choices, offered) ? [] : ['**/__screenshots__/**']),
    ...(locales.includes('ar') ? [] : ['**/__screenshots__/**/*-arabic-*']),
  ])
  return files.filter((file) => !left(file))
}

/** Edits of the JSON files, which have no comments to mark a block with. */
function jsonEdits(
  choices: Choices,
  files: string[],
  meta: Json,
  messages: (content: Json) => Json,
): Record<string, (content: never) => unknown> {
  const { themes, locales } = choices
  const has = (path: string) => files.some((file) => file.startsWith(path))
  const version = { version: '0.0.0' }

  return {
    'meta.json': () => meta,
    'package.json': ({ scripts, workspaces, ...manifest }: Manifest) => {
      const { cli: _cli, template: _template, ...others } = scripts ?? {}
      return {
        ...manifest,
        ...version,
        workspaces: workspaces?.filter((glob) => has(glob.replace(/\*/g, ''))),
        scripts: others,
      }
    },
    'packages/*/package.json': ({ exports, ...manifest }: Manifest) => {
      // The token files the theme editor reads, which stays here.
      const { './sources': _sources, ...others } = exports ?? {}
      return { ...manifest, ...version, ...(exports && { exports: others }) }
    },
    'apps/storybook/package.json': ({
      devDependencies,
      ...manifest
    }: Manifest) => {
      // It writes the archive of the theme editor.
      const { fflate: _fflate, ...others } = devDependencies ?? {}
      return { ...manifest, devDependencies: others }
    },
    '.changeset/config.json': ({
      ignore,
      ...others
    }: {
      ignore: string[]
    }) => ({
      ...others,
      ignore: ignore.filter(
        (name) =>
          // The CLI, which keeps the name of this repository.
          name.startsWith('@') &&
          (has('apps/figma-plugin/') || !name.endsWith('/figma-plugin')) &&
          (has('examples/') || !name.endsWith('-example')),
      ),
    }),
    'biome.json': ({
      overrides,
      ...others
    }: {
      overrides: { includes: string[] }[]
    }) => ({
      ...others,
      overrides: overrides.filter(({ includes }) =>
        includes.some((path) => path.includes('*') || files.includes(path)),
      ),
    }),
    [INLANG]: (settings: Json) => ({
      ...settings,
      baseLocale: locales[0],
      locales,
    }),
    [RESOLVER]: (resolver: {
      modifiers: { theme: { contexts: Json } & Json } & Json
    }) => {
      const { theme } = resolver.modifiers
      const contexts = Object.fromEntries(
        themes.map((name) => [name, theme.contexts[name]]),
      )
      return {
        ...resolver,
        modifiers: {
          ...resolver.modifiers,
          theme: { ...theme, default: themes[0], contexts },
        },
      }
    },
    'translations/*.json': messages,
  }
}

/** Leaves out the messages of the parts a project does not take. */
async function messageFilter(files: string[], parts: string[]) {
  const sources = await Promise.all(
    files
      .filter((file) =>
        /^(apps|examples)\/.*\.(ts|tsx|svelte|mdx|astro)$/.test(file),
      )
      .map((file) => readFile(join(root, file), 'utf8')),
  )
  const words = new Set(sources.flatMap((text) => text.match(/\w+/g) ?? []))
  return ({ examples, ...messages }: Json) => {
    const kept = Object.entries(EXAMPLE_MESSAGES)
      .filter(([part]) => parts.includes(part))
      .map(([, key]) => [key, (examples as Json)[key]])
    return {
      ...Object.fromEntries(
        Object.entries(messages).filter(
          ([key]) => key.startsWith('$') || words.has(key),
        ),
      ),
      ...(kept.length && { examples: Object.fromEntries(kept) }),
    }
  }
}

const git = (...args: string[]) =>
  Bun.spawnSync(['git', ...args], { cwd: root, stderr: 'ignore' })
    .stdout.toString()
    .trim()

/** `meta.json` of the project, with where it comes from, to update it later. */
const metaOf = ({
  identity,
  themes,
  locales,
  parts,
  commit,
  version,
}: Choices) => ({
  ...identity,
  template: {
    repository: undefined as string | undefined,
    version:
      (commit ? version : git('describe', '--tags', '--abbrev=0')) || null,
    commit: commit ?? git('rev-parse', 'HEAD'),
    themes,
    locales,
    parts,
  },
})

const isText = (bytes: Buffer) => !bytes.subarray(0, 8000).includes(0)

/** Writes the project in `directory`, which must be new or empty. */
export async function createProject(directory: string, choices: Choices) {
  const offered = await available()
  const errors = choiceErrors(choices, offered)
  if (errors.length) throw new Error(errors.join('\n'))
  if (existsSync(directory) && (await readdir(directory)).length) {
    throw new Error(`${directory} is not empty`)
  }

  const { identity, themes, locales, parts } = choices
  const source = await readJson<Identity & Json>('meta.json')
  const rename = renamer(source, identity)
  const all = repositoryFiles()
  const files = selectFiles(all, choices, offered)
  const year = new Date().getFullYear()

  const holds: Holds = (condition) => {
    const [kind, name = ''] = condition.split(':')
    if (kind === 'repository') return false
    if (kind === 'part' && offered.parts.includes(name)) {
      return parts.includes(name)
    }
    if (condition === 'themes:all') {
      return offered.themes.every((theme) => themes.includes(theme))
    }
    if (kind === 'theme' && offered.themes.includes(name)) {
      return themes.includes(name)
    }
    if (kind === 'locale' && offered.locales.includes(name)) {
      return locales.includes(name)
    }
    throw new Error(`Unknown condition "${condition}"`)
  }

  const meta = metaOf(choices)
  meta.template.repository = source.repository
  const untouched = matches(config.untouched)
  /** Leaves out the lines of `template.config.ts`. */
  const dropLines = (file: string, text: string) => {
    const starts = config.lines
      .filter((l) => l.file === file && !(l.part && parts.includes(l.part)))
      .flatMap((l) => l.starts)
    return starts.length
      ? text
          .split('\n')
          .filter((line) => !starts.some((start) => line.startsWith(start)))
          .join('\n')
      : text
  }
  const edits = Object.entries(
    jsonEdits(choices, files, meta, await messageFilter(files, parts)),
  ).map(([glob, edit]) => ({ match: matches([glob]), edit }))

  const write = async (file: string, content: string | Buffer) => {
    const path = join(directory, file)
    await mkdir(dirname(path), { recursive: true })
    await writeFile(path, content)
  }

  await Promise.all(
    files.map(async (file) => {
      // `.claude/skills`
      if ((await lstat(join(root, file))).isSymbolicLink()) {
        await mkdir(dirname(join(directory, file)), { recursive: true })
        return symlink(await readlink(join(root, file)), join(directory, file))
      }
      const bytes = await readFile(join(root, file))
      if (!isText(bytes) || untouched(file)) return write(file, bytes)
      const text = bytes.toString('utf8')
      // The code keeps its notice, as the MIT license asks.
      if (file === 'LICENSE' || file.endsWith('/LICENSE')) {
        return write(
          file,
          text.replace(
            /^Copyright /m,
            `Copyright (c) ${year} ${identity.author}\n$&`,
          ),
        )
      }
      const edit = edits.find(({ match }) => match(file))?.edit
      if (edit) {
        const content = json(edit(JSON.parse(text) as never))
        return write(file, file === 'meta.json' ? content : rename(content))
      }
      return write(
        file,
        rename(dropLines(file, applyBlocks(text, holds, file))),
      )
    }),
  )

  const readme = await readFile(
    join(import.meta.dir, 'files/README.md'),
    'utf8',
  )
  const changelog = await readFile(
    join(import.meta.dir, 'files/CHANGELOG.md'),
    'utf8',
  )
  const list = (names: string[]) =>
    names.map((name) => `\`${name}\``).join(', ')
  const values: Record<string, string> = {
    ...identity,
    themes: list(themes),
    theme: themes[0] ?? '',
    languages: locales
      .map((name) =>
        new Intl.DisplayNames(['en'], { type: 'language' }).of(name),
      )
      .join(', '),
    locale: locales[0] ?? '',
    template: source.repository,
  }
  await write(
    'README.md',
    applyBlocks(readme, (condition) =>
      condition === 'own-baselines'
        ? !keepsBaselines(choices, offered)
        : holds(condition),
    ).replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
      const value = values[key]
      if (value === undefined) throw new Error(`README: no value for ${key}`)
      return value
    }),
  )
  const changelogs = all.filter(matches([config.changelogs]))
  const kept = new Set(files.map((file) => dirname(file)))
  await Promise.all(
    changelogs
      .filter((file) => kept.has(dirname(file)))
      .map((file) => write(file, changelog)),
  )
}
