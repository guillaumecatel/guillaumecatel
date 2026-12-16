/**
 * Downloads the template from GitHub, as the published CLI does. Writing it
 * never ended in some versions of Bun, which a local server does not show: the
 * CI runs this with the oldest ones.
 */
import { download, removeDownloads } from '../src/template'

const { fetch } = globalThis
// The API allows few requests without an account: the CI would run out of them.
globalThis.fetch = ((url: string, init?: RequestInit) =>
  url.startsWith('https://api.github.com/')
    ? Promise.resolve(
        Response.json([{ name: 'v0.1.0', commit: { sha: 'v0.1.0' } }]),
      )
    : fetch(url, init)) as typeof fetch

setTimeout(() => {
  console.error(`Bun ${Bun.version}: the download never ends`)
  process.exit(1)
}, 60_000)

const { directory } = await download()
const found = await Bun.file(`${directory}/template.config.ts`).exists()
await removeDownloads()
console.log(`Bun ${Bun.version}: ${found ? 'downloaded' : 'no template'}`)
process.exit(found ? 0 : 1)
