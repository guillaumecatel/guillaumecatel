import { afterAll, describe, expect, test } from 'bun:test'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import config from '../../template.config'
import { applyBlocks } from './blocks'
import {
  available,
  type Choices,
  choiceErrors,
  createProject,
  repositoryFiles,
  selectFiles,
} from './create'
import { type Identity, identityErrors, renamer } from './identity'

const offered = await available()
const files = repositoryFiles()
const identity: Identity = {
  name: 'atelier',
  scope: '@ada',
  author: 'Ada Lovelace',
  email: 'ada@example.com',
  website: 'https://ada.example',
  repository: 'https://github.com/ada-lovelace/atelier',
  license: 'MIT',
}
const everything: Choices = { identity, ...offered }
const smallest: Choices = {
  identity,
  locales: ['fr'],
  themes: ['mondrian'],
  parts: [],
}

describe('blocks', () => {
  const holds = (condition: string) => condition === 'yes'

  test('keeps what holds, without the markers', () => {
    const text = [
      'a',
      '<!-- template:if yes -->',
      'b',
      '<!-- template:end -->',
      '  // template:if no',
      'c',
      '  // template:end',
      "'d', // template:only yes",
      "'e', // template:only no",
      '| f | <!-- template:only yes -->',
      '/* template:if no */',
      'g',
      '/* template:end */',
    ].join('\n')
    expect(applyBlocks(text, holds)).toBe("a\nb\n'd',\n| f |")
  })

  test('a text about the markers is not a marker', () => {
    const text = 'between `template:if <condition>` and `template:end`'
    expect(applyBlocks(text, holds)).toBe(text)
  })

  test('refuses a block that is not closed, opened or is nested', () => {
    const start = '# template:if yes'
    expect(() => applyBlocks(start, holds)).toThrow('never ends')
    expect(() => applyBlocks('# template:end', holds)).toThrow('alone')
    expect(() => applyBlocks(`${start}\n${start}`, holds)).toThrow('nested')
  })
})

describe('identity', () => {
  test('replaces every name, the longest first', () => {
    const from: Identity = {
      ...identity,
      name: 'studio',
      scope: '@studio',
      author: 'Grace Hopper',
      email: 'hello@studio.dev',
      website: 'https://studio.dev',
      repository: 'https://github.com/studio/studio',
    }
    expect(
      renamer(
        from,
        identity,
      )(
        '@studio/svelte studio hello@studio.dev https://docs.studio.dev Grace Hopper raw/studio/studio/badges https://github.com/studio/studio.git',
      ),
    ).toBe(
      '@ada/svelte atelier ada@example.com https://docs.ada.example Ada Lovelace raw/ada-lovelace/atelier/badges https://github.com/ada-lovelace/atelier.git',
    )
  })

  test('says what is wrong', () => {
    expect(identityErrors(identity)).toEqual([])
    expect(
      identityErrors({
        name: 'My Project',
        scope: 'ada',
        author: ' ',
        email: 'ada',
        website: 'ada.example',
        repository: 'https://github.com/ada/',
        license: 'MIT',
      }),
    ).toHaveLength(6)
  })
})

describe('template.config.ts', () => {
  const matching = (glob: string) =>
    files.filter((file) => new Bun.Glob(glob).match(file))

  test('every path names a file', () => {
    const globs = [
      ...config.stays.filter(
        (glob) => !/^(inspirations|projects)\//.test(glob),
      ),
      ...Object.values(config.parts).flatMap((part) => part.files),
      ...config.needs.flatMap((need) => need.files),
      ...config.untouched,
      config.changelogs,
    ]
    expect(globs.filter((glob) => !matching(glob).length)).toEqual([])
  })

  test('every line to leave out is there', () => {
    for (const { file, starts } of config.lines) {
      const lines = readFileSync(
        join(import.meta.dir, '../..', file),
        'utf8',
      ).split('\n')
      expect(
        starts.filter((start) => !lines.some((line) => line.startsWith(start))),
      ).toEqual([])
    }
  })

  test('every workspace is a choice or always there', () => {
    const optional = Object.values(config.parts).flatMap((part) => part.files)
    const workspaces = files
      .filter((file) =>
        /^(apps|examples|packages)\/[^/]+\/package\.json$/.test(file),
      )
      .filter(
        (file) =>
          ![...optional, ...config.stays].some((glob) =>
            new Bun.Glob(glob).match(file),
          ),
      )
    // A new workspace must be added to this list, to the parts or to what stays.
    expect(workspaces.sort()).toEqual([
      'apps/storybook/package.json',
      'packages/design-tokens/package.json',
      'packages/fonts/package.json',
      'packages/motion/package.json',
      'packages/recipes/package.json',
      'packages/svelte/package.json',
      'packages/tsconfigs/package.json',
    ])
  })
})

describe('choices', () => {
  test('only what the repository offers', () => {
    expect(choiceErrors(everything, offered)).toEqual([])
    expect(
      choiceErrors(
        { identity, themes: ['memphis'], locales: [], parts: ['cms'] },
        offered,
      ),
    ).toHaveLength(3)
  })

  test('the screenshots follow the themes and the base language', () => {
    const screenshots = (choices: Partial<Choices>) =>
      selectFiles(files, { ...everything, ...choices }, offered).filter(
        (file) => file.includes('__screenshots__'),
      )
    expect(screenshots({}).length).toBeGreaterThan(0)
    expect(screenshots({ themes: ['mondrian'] })).toEqual([])
    expect(
      screenshots({ locales: ['en'] }).filter((f) => f.includes('-arabic-')),
    ).toEqual([])
  })
})

describe('a project', () => {
  const directory = mkdtempSync(join(tmpdir(), 'template-'))
  afterAll(() => rmSync(directory, { recursive: true, force: true }))
  const read = (file: string) => readFileSync(join(directory, file), 'utf8')
  const create = createProject(directory, smallest)

  test('has its own meta.json, with where it comes from', async () => {
    await create
    const { template, ...meta } = JSON.parse(read('meta.json'))
    expect(meta).toEqual(identity)
    expect(template).toMatchObject({
      themes: ['mondrian'],
      locales: ['fr'],
      parts: [],
    })
    expect(template.commit).toMatch(/^[0-9a-f]{40}$/)
  })

  test('keeps the version of a download', async () => {
    const other = mkdtempSync(join(tmpdir(), 'template-'))
    afterAll(() => rmSync(other, { recursive: true, force: true }))
    const from = { commit: 'abc123', version: 'v1.2.3' }
    await createProject(other, { ...smallest, ...from })
    const meta = JSON.parse(readFileSync(join(other, 'meta.json'), 'utf8'))
    expect(meta.template).toMatchObject(from)
  })

  test('has its names, and the notice of the MIT license', async () => {
    await create
    const { name } = JSON.parse(read('packages/svelte/package.json'))
    expect(name).toBe('@ada/svelte')
    expect(read('LICENSE')).toMatch(
      /Copyright \(c\) \d{4} Ada Lovelace\nCopyright \(c\) 2026 /,
    )
    expect(read('README.md')).toContain('# atelier')
    expect(read('README.md')).not.toMatch(/\{\{|template:|examples\//)
  })

  test('has its themes, its languages and its parts only', async () => {
    await create
    const { theme } = JSON.parse(
      read('packages/design-tokens/src/tokens.resolver.json'),
    ).modifiers
    expect(theme.default).toBe('mondrian')
    expect(Object.keys(theme.contexts)).toEqual(['mondrian'])
    expect(JSON.parse(read('project.inlang/settings.json'))).toMatchObject({
      baseLocale: 'fr',
      locales: ['fr'],
    })
    const messages = JSON.parse(read('translations/fr.json'))
    expect(messages.examples).toBeUndefined()
    expect(messages.button_save_changes).toBeString()
    for (const path of [
      'apps/cli',
      'examples',
      'ROADMAP.md',
      'template.config.ts',
    ]) {
      expect(existsSync(join(directory, path))).toBe(false)
    }
    expect(read('.github/workflows/ci.yml')).not.toContain('tonal')
  })

  test('leaves the theme editor here, and nothing that needs it', async () => {
    await create
    for (const path of [
      'apps/storybook/src/theme-editor',
      'apps/storybook/src/stories/ThemeEditor.stories.svelte',
      'packages/design-tokens/plugins/sources.ts',
      'packages/design-tokens/lib/theme/create.ts',
    ]) {
      expect(existsSync(join(directory, path))).toBe(false)
    }
    const { exports } = JSON.parse(read('packages/design-tokens/package.json'))
    expect(exports['./sources']).toBeUndefined()
    expect(exports['./theme']).toBeDefined()
    expect(read('apps/storybook/package.json')).not.toContain('fflate')
    for (const path of [
      'packages/design-tokens/terrazzo.config.ts',
      'packages/design-tokens/lib/theme/index.ts',
      'packages/design-tokens/README.md',
      'apps/storybook/README.md',
      'apps/storybook/src/stories/foundations/Themes.mdx',
      'translations/fr.json',
    ]) {
      expect(read(path)).not.toMatch(/theme.?editor|sourcesPlugin|\.\/create/i)
    }
  })

  test('is not written over another one', async () => {
    await create
    expect(createProject(directory, smallest)).rejects.toThrow('not empty')
  })
})
