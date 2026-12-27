/**
 * Runs the checks of the CI that need no container, and only prints what fails:
 * the output of everything that passes is long to read, and costs tokens to an
 * AI agent. `--stories` adds the stories in every variant, which take minutes.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { $ } from 'bun'

const ROOT = join(import.meta.dir, '..')
/** Ignored by Git, like everything in `node_modules`. */
const LOGS = join(ROOT, 'node_modules/.cache/check')
const MAX_LINES = 120

/** The end of a long output, where the tools write their errors and summary. */
export function excerpt(output: string, log: string, max = MAX_LINES) {
  const lines = output.trim().split('\n')
  if (lines.length <= max) return lines.join('\n')
  return [
    `… ${lines.length - max} lines above, in ${log}`,
    ...lines.slice(-max),
  ].join('\n')
}

/** Commands by name, run in this order. Turborepo leaves out what passes. */
export function steps(stories: boolean): Record<string, string> {
  const turbo = (task: string) =>
    `bun turbo run ${task} --output-logs=errors-only --ui=stream`
  const tests = stories
    ? turbo('test')
    : `${turbo('test')} --filter=!@guillaumecatel/storybook`

  return {
    lint: 'bun biome ci .',
    packages: 'bun syncpack format --check && bun syncpack lint',
    unused: 'bun run knip',
    translations: 'bun run check:i18n',
    types: `${turbo('typecheck')} && bun run typecheck:root`,
    tests: `${tests} && bun run test:root`,
    build: turbo('build'),
  }
}

/** Runs every step, even after a failure, and returns the names that failed. */
async function check(commands: Record<string, string>) {
  const failed: string[] = []
  await mkdir(LOGS, { recursive: true })

  for (const [name, command] of Object.entries(commands)) {
    const start = performance.now()
    const { exitCode, stdout, stderr } = await $`${{ raw: command }}`
      .cwd(ROOT)
      .nothrow()
      .quiet()
    const seconds = Math.round((performance.now() - start) / 1000)

    if (exitCode === 0) {
      console.log(`✓ ${name} (${seconds}s)`)
      continue
    }
    const output = Bun.stripANSI(`${stdout}\n${stderr}`)
    const log = join(LOGS, `${name}.log`)
    await writeFile(log, output)
    failed.push(name)
    console.log(
      `✗ ${name} (${seconds}s): ${command}\n${excerpt(output, relative(ROOT, log))}`,
    )
  }
  return failed
}

if (import.meta.main) {
  const failed = await check(steps(process.argv.includes('--stories')))
  if (failed.length > 0) {
    console.log(`Failed: ${failed.join(', ')}`)
    process.exit(1)
  }
}
