import node from '@astrojs/node'
import svelte from '@astrojs/svelte'
import { paraglideVitePlugin } from '@inlang/paraglide-js'
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

import {
  type FontFamily,
  fontFaces,
  fontPath,
  geist,
  instrumentSans,
  instrumentSerif,
} from '@guillaumecatel/fonts'

import routes from './routes'

/**
 * A family of `@guillaumecatel/fonts` for Astro's font API: its variable
 * faces, or the static ones when it has none, served from `_astro/fonts` with a fallback font adjusted to its
 * metrics. `<Font>` (`Document.astro`) writes their `@font-face` and
 * preloads them.
 */
const font = (family: FontFamily, cssVariable: `--font-${string}`) => {
  const [first, ...rest] = fontFaces(family, {
    variable: family.variable !== undefined,
  }).map((face) => ({
    src: [`@guillaumecatel/fonts/${fontPath(face, 'woff2')}`] satisfies [
      string,
    ],
    weight: Array.isArray(face.weight)
      ? face.weight.join(' ')
      : String(face.weight),
    style: face.style,
  }))
  if (!first) throw new Error(`${family.name} has no faces`)
  const variants: [typeof first, ...(typeof first)[]] = [first, ...rest]
  return {
    provider: fontProviders.local(),
    name: family.name,
    cssVariable,
    fallbacks: [family.fallback],
    options: { variants },
  }
}

/**
 * The modules of the page scripts (`<script>` of a layout, Astro's client
 * router): left out of the islands' chunks, so that a page script imports
 * none of the islands' code (Svelte, the components), and runs at once.
 */
const PAGE_SCRIPT =
  /\.astro\?|[\\/]astro[\\/]dist[\\/]|[\\/]lib[\\/](?:server-islands|page-transitions|entrances)|[\\/]motion[\\/]src[\\/]/

/**
 * The islands' chunks, by the islands that import them, the small ones
 * merged: some forty files on a page instead of eighty, fetched in fewer
 * round trips (a browser opens six connections to a server over HTTP/1.1).
 */
const islandChunks = {
  name: 'shared',
  test: (id: string) => !PAGE_SCRIPT.test(id),
  entriesAware: true,
  entriesAwareMergeThreshold: 16_000,
}

/** `astro build`, not the development server: its modules stay external. */
const command = process.argv.includes('build') ? 'build' : 'serve'

export default defineConfig({
  trailingSlash: 'never',
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  // Behind the proxy that ends HTTPS, the public address comes from its
  // `X-Forwarded-*` headers: canonical links and the check of the forms'
  // origin need it. Only these hosts are trusted.
  security: {
    allowedDomains: [
      { protocol: 'https', hostname: 'tonal.examples.guillaumecatel.com' },
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'http', hostname: '127.0.0.1' },
    ],
  },
  integrations: [svelte()],
  fonts: [
    font(instrumentSans, '--font-instrument-sans'),
    font(geist, '--font-geist'),
    font(instrumentSerif, '--font-instrument-serif'),
  ],
  vite: {
    // The server runs without `node_modules` (see `Dockerfile`).
    ssr: command === 'build' ? { noExternal: true } : {},
    environments: {
      client: {
        build: {
          rolldownOptions: {
            output: {
              codeSplitting: {
                groups: [islandChunks],
              },
            },
          },
        },
      },
    },
    plugins: [
      svelteDevtools(),
      tailwindcss(),
      paraglideVitePlugin({
        project: '../../project.inlang',
        outdir: './src/messages',
        strategy: ['url', 'preferredLanguage'],
        urlPatterns: routes,
      }),
    ],
  },
})
