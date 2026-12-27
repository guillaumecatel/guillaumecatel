import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const reports = {
  'design-tokens': 'packages/design-tokens/coverage/lcov.info',
  fonts: 'packages/fonts/coverage/lcov.info',
  motion: 'packages/motion/coverage/lcov.info',
  recipes: 'packages/recipes/coverage/lcov.info',
  'svelte-unit': 'packages/svelte/coverage/lcov.info',
  'svelte-components': 'apps/storybook/coverage/lcov.info',
  'figma-plugin': 'apps/figma-plugin/coverage/lcov.info', // template:only part:figma-plugin
  tonal: 'examples/music-streaming-service/coverage/lcov.info', // template:only part:tonal
}

export function lineCoverage(lcov: string): number {
  let found = 0
  let hit = 0
  if (!lcov.trimEnd().endsWith('end_of_record')) {
    throw new Error('Invalid LCOV report: missing end of record')
  }
  const records = lcov.split('end_of_record').map((record) => record.trim())

  for (const record of records.filter(Boolean)) {
    const lines = /^LF:(\d+)$/m.exec(record)
    const covered = /^LH:(\d+)$/m.exec(record)
    if (!lines?.[1] || !covered?.[1]) {
      throw new Error('Invalid LCOV record: missing line totals')
    }
    const count = Number(lines[1])
    const hits = Number(covered[1])
    if (
      !Number.isSafeInteger(count) ||
      !Number.isSafeInteger(hits) ||
      hits > count
    ) {
      throw new Error('Invalid LCOV record: invalid line totals')
    }
    found += count
    hit += hits
  }
  if (
    !Number.isSafeInteger(found) ||
    !Number.isSafeInteger(hit) ||
    found === 0
  ) {
    throw new Error('LCOV report has no measurable lines')
  }
  return (hit / found) * 100
}

export function coverageBadge(coverage: number): string {
  if (!Number.isFinite(coverage) || coverage < 0 || coverage > 100) {
    throw new Error('Invalid coverage percentage')
  }
  const percentage = `${coverage.toFixed(1)}%`
  const color =
    coverage >= 90 ? '#166534' : coverage >= 80 ? '#854d0e' : '#b91c1c'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="116" height="20" role="img" aria-label="line coverage: ${percentage}">
<title>line coverage: ${percentage}</title>
<rect width="116" height="20" rx="3" fill="#555"/>
<path fill="${color}" d="M66 0h47a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H66z"/>
<g fill="#fff" text-anchor="middle" font-family="Verdana,sans-serif" font-size="11">
<text x="33" y="14">coverage</text><text x="91" y="14">${percentage}</text>
</g>
</svg>\n`
}

async function writeBadges(): Promise<void> {
  const badges = await Promise.all(
    Object.entries(reports).map(async ([name, path]) => ({
      name,
      svg: coverageBadge(lineCoverage(await readFile(path, 'utf8'))),
    })),
  )
  const directory = 'coverage-badges'
  await mkdir(directory, { recursive: true })
  await Promise.all(
    badges.map(({ name, svg }) =>
      writeFile(join(directory, `${name}.svg`), svg),
    ),
  )
}

if (import.meta.main) await writeBadges()
