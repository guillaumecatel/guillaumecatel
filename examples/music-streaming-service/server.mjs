// Serves the build with compressed responses (gzip or Brotli). The
// standalone server of `@astrojs/node` sends pages and assets uncompressed.
import { createServer } from 'node:http'

import compression from 'compression'

// Imports the request handler without starting the built-in server.
process.env.ASTRO_NODE_AUTOSTART = 'disabled'
const { handler } = await import('./dist/server/entry.mjs')

const compress = compression()
const host = process.env.HOST ?? 'localhost'
const port = Number(process.env.PORT ?? 4321)

createServer((request, response) => {
  compress(request, response, () => handler(request, response))
}).listen(port, host, () => {
  console.log(`Tonal is served on http://${host}:${port}`)
})
