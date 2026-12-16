import { afterAll, afterEach, expect, spyOn, test } from 'bun:test'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { createProject, download, removeDownloads } from './template'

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

afterEach(() => removeDownloads())

test('downloads the template', async () => {
  const source = join(directory, 'repository-main')
  await Bun.write(join(source, 'README.md'), '# Template')
  const archive = join(directory, 'archive.tar.gz')
  Bun.spawnSync(['tar', '-czf', archive, '-C', directory, 'repository-main'])

  using server = Bun.serve({
    port: 0,
    fetch: ({ url }) =>
      url.includes('/commits/')
        ? Response.json({ sha: 'abc123' })
        : new Response(Bun.file(archive)),
  })
  const { fetch } = globalThis
  const mock = spyOn(globalThis, 'fetch').mockImplementation(((
    url: string,
    init?: RequestInit,
  ) => fetch(new URL(new URL(url).pathname, server.url), init)) as typeof fetch)
  try {
    const { directory: root, commit } = await download()
    expect(commit).toBe('abc123')
    expect(await Bun.file(join(root, 'README.md')).text()).toBe('# Template')
  } finally {
    mock.mockRestore()
  }
})
