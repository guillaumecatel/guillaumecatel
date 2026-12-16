#!/usr/bin/env node
/**
 * Runs the CLI in Bun, which its interface needs, however it was started:
 * `bunx` follows the line above and may well be in Node here.
 */
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const entry = new URL('../dist/index.js', import.meta.url)

if (process.versions.bun) {
  await import(entry.href)
} else {
  const { error, status } = spawnSync(
    'bun',
    [fileURLToPath(entry), ...process.argv.slice(2)],
    { stdio: 'inherit' },
  )
  if (error) {
    console.log(`Guillaume Catel — Front-end Engineer
https://guillaumecatel.com
hello@guillaumecatel.com

The interactive version needs Bun: https://bun.sh`)
  }
  process.exitCode = status ?? 1
}
