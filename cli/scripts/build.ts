/**
 * Builds what npm serves: one file, with the colors of the themes inside, so
 * the packages of this repository are not needed to run it.
 */
import { rm } from 'node:fs/promises'
import { join } from 'node:path'

const root = join(import.meta.dir, '..')
const outdir = join(root, 'dist')

await rm(outdir, { recursive: true, force: true })
const { outputs } = await Bun.build({
  entrypoints: [join(root, 'src/index.ts')],
  outdir,
  target: 'bun',
  external: ['@opentui/core'],
  minify: { syntax: true, whitespace: true },
})
for (const { path, size } of outputs) {
  console.log(`${path.slice(root.length + 1)}  ${(size / 1024).toFixed(1)} kB`)
}
