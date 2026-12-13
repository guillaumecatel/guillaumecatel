/**
 * Bundles the plugin into `dist/code.js`, the file the manifest loads. The
 * tokens of `@guillaumecatel/design-tokens/figma` are inlined: the plugin has no
 * network access.
 */
import { watch } from 'node:fs'

const root = new URL('..', import.meta.url).pathname

async function build() {
  const result = await Bun.build({
    entrypoints: [`${root}src/main.ts`],
    outdir: `${root}dist`,
    naming: 'code.js',
    target: 'browser',
    format: 'iife',
    minify: false,
  })
  if (!result.success) {
    for (const log of result.logs) console.error(log)
    throw new Error('Figma plugin build failed')
  }
  console.log(`dist/code.js: ${(result.outputs[0]?.size ?? 0) / 1000} kB`)
}

await build()
if (process.argv.includes('--watch')) {
  watch(`${root}src`, { recursive: true }, () => {
    build().catch((error) => console.error(error))
  })
}
