# @guillaumecatel/music-streaming-service-example

Bun unit tests: ![Loaded code line coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/tonal.svg)

This covers only code loaded by Bun unit tests; it excludes Astro pages,
browser journeys and unimported files. The badge weights all lines in the LCOV
report; Bun's console summary averages the per-file percentages instead.

Tonal, a music streaming app built with [Astro](https://astro.build) and the
design system, on the catalog of the public
[Deezer API](https://developers.deezer.com/api): its charts, albums,
playlists and artists, and the 30-second previews of their tracks.

![Home page of Tonal: a sidebar with the library, then rows of playlists and artists](./screenshot.png)

Pages are written with the components of `@guillaumecatel/svelte` only: no
HTML markup nor Tailwind classes, except in the document shell
(`src/layouts/Document.astro`).

## Scripts

Run from this folder (or with `--filter` from the root):

| Command             | Action                                              |
| ------------------- | --------------------------------------------------- |
| `bun run dev`       | Dev server on `localhost:4321`                      |
| `bun run build`     | Node server build (standalone) in `dist/`           |
| `bun run preview`   | Serves the build                                    |
| `bun run start`     | Serves the build, compressed (`server.mjs`)         |
| `bun run typecheck` | `astro check`, then `svelte-check`                  |
| `bun run test`      | Unit tests (`bun test src`)                         |
| `bun run test:e2e`  | Journeys, layout, offline and budgets (build first) |

`astro check` checks the props of the design system components in the pages,
with the types of `src/types/svelte-shims.d.ts`: the package of Astro's Svelte
integration cannot be resolved from the design system.

`astro check` does not type the inside of `.svelte` files thoroughly:
`svelte-check` does. Run the one of the repository (`bun run typecheck`):
`bunx` may resolve another install, with its own types of Svelte, and
report errors that are not.

### Svelte DevTools

With `bun run dev` running, open the app and then
`http://localhost:4321/.svelte-devtools/` in another tab to inspect its
Svelte components and reactivity. The first connection requires the one-time
code printed by the dev server. The tools run only in development and are
not included in production builds. Astro is not SvelteKit, so
SvelteKit-specific panels are unavailable.

The standalone server of `@astrojs/node` sends responses uncompressed:
`server.mjs` imports its request handler and serves it with gzip or Brotli
(`compression`). Set `HOST` and `PORT` to change where it listens
(`localhost:4321` by default).

### Docker image

`Dockerfile` builds the app and bundles its server: the image holds `dist`,
`server.mjs` and no `node_modules`. From the root of the repository:

```sh
docker build -f examples/music-streaming-service/Dockerfile -t tonal .
docker run --rm -p 4321:4321 tonal
```

Behind a proxy that ends HTTPS, forward `X-Forwarded-Proto` and the host: the
canonical links and the forms need the public address. Only the hosts of
`security.allowedDomains` (`astro.config.ts`) are trusted: add yours there.

### Budgets

`e2e/budgets.spec.ts` fails when a page outgrows its weight (HTML, CSS, scripts
and fonts, compressed), moves while it loads, breaks an accessibility rule of
axe, or loses a tag search engines read. Raise a budget on purpose, with the
reason in the commit.

## Offline

The production app registers a service worker over HTTPS (or localhost).
After a first online visit, it keeps an offline page in each language and up
to 30 public copies of albums, playlists, artists and tracks visited while
online. The offline page lists these simplified copies (titles and track lists,
and an artist's albums). They may be out of date and do not include the
account, library or likes.
Playback, search and radios require a connection; audio and API responses are
not cached. The browser may evict its cache when storage is needed.

The worker also caches built assets and refreshes the offline page when the
app is opened online. It does not run in development. To test it, build and
start the app, visit a catalog page, then disconnect and reload it. The
automated browser tests run against the production build with a mocked Deezer
catalog; install Playwright's Chromium with `bunx playwright install chromium`.

## The app

| Route             | Page                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------- |
| `/`               | Shelves of the charts, the mixes and the editors' picks, each loaded as a server island |
| `/search?q=`      | Tracks, artists, albums, playlists and mixes, a tab each (`?type=`)                     |
| `/library`        | Saved albums and playlists, followed artists: filter and sort                           |
| `/library/liked`  | The liked tracks, the most recent first                                                 |
| `/album/[id]`     | An album: play, save, share, go to the artist, its tracks                               |
| `/playlist/[id]`  | A playlist, likewise                                                                    |
| `/artist/[id]`    | An artist: popular tracks, albums, singles, related artists                             |
| `/radio/[id]`     | A mix: endless, more tracks drawn as it plays                                           |
| `/track/[id]`     | The player opened on a track (see below)                                                |
| `/settings`       | Theme, mode, contrast, density, motion and language                                     |
| `/login`          | Log in: email and password, or Google, Apple, GitHub, Microsoft (simulated)             |
| `/signup`         | Create the account: name, email, password and the terms, or a service                   |
| `/reset-password` | The address to mail a link to, then the new password (`?token=`)                        |
| `/api/…`          | The queue of a collection, search as you type, a fresh preview URL                      |

Every page renders in English (`/`), French (`/fr/…`) or Arabic (`/ar/…`,
right to left), with Paraglide (`routes.ts`). The 404 and 500 pages render
in the frame of the app; the middleware renders them, and the server
islands, in the locale of the page.

### Frame and player

`src/layouts/App.astro` lays the app out with `Shell`: a resizable sidebar
(main menu and library, `AppSidebar`) from `lg` up, collapsed to icons or
opened back by its button, its width kept for the session in a cookie
(`sidebar`) so the server renders every page with it, a bottom tab bar below, and the
player in the footer. `<ClientRouter />` swaps the pages and keeps the
player (`transition:persist`), so playback goes on. The cover of a card goes to
the header of its page, and back when the card shows there
(`src/lib/page-transitions.ts`, on `@guillaumecatel/motion`). The parts of the
new page then come in reading order, and the shelves as they are scrolled to
(`src/lib/entrances.ts`); nothing moves on the way back. The bar of the player
slides over the page before taking its room (`src/lib/player/arrival.ts`). The count and the
timeline of the player (`src/lib/player/opening.ts`) only load when needed, to
keep the scripts in their budget.

The player (`PlayerBar`) plays the previews with the design system
`MediaPlayer`: previous and next, shuffle, repeat, seek, volume and the
queue. A click on the bar opens it in full (`PlayerView`, a `Drawer` over
the viewport): the cover blurred behind, a record that turns while it
plays. Opened, it is the page of its track: the browser pushes `/track/:id`
over the page, and the server renders the same view at that address, so
the link can be shared (`src/lib/player/track-route.ts`).

The player is kept in `localStorage` and restored, paused, at its position
after a reload; it drives the Media Session (lock screen, media keys). A
preview URL expires after 15 minutes: the player asks for a new one when
it fails.

### State

Islands hydrate separately: they share Nano Stores (`src/lib/stores`), the
player and the library.

- The player's logic is pure and unit tested (`player.test.ts`).
- The library, the liked tracks and the preferences live in cookies
  (`library`, `liked`, `preferences`), so the server renders them: the sidebar with its
  library, the page in its theme and mode with no flash (`data-theme`,
  `data-mode`, `data-contrast`, `data-density` and `data-motion` on `<html>`).

### Demo account

There is no account server: `src/actions` (Astro Actions) plays its part.
The forms (`LogInView`, `SignUpView`, `ResetPasswordView`) check their
fields as the member types, with the rules of `src/lib/auth.ts`; each
action checks them again, waits a moment as a real server would, and
writes the `member` and `signed-out` cookies the header reads. Errors come
back as codes, worded in the page's language by the browser.

- Logging in accepts any address with a password of 8 characters or more.
- Google, Apple, GitHub and Microsoft sign in without a window: the server
  answers for the service, as the demo member.
- Resetting the password mails nothing: the page offers the link instead.
- The forms come back to the page they were opened from (`?redirect=`, a
  path of the app only).

### Catalog

`src/lib/deezer` is a typed client of the Deezer API: no key, its quota (50
requests per 5 seconds) waited out. It runs on the server only (the API
sends no CORS headers): `src/lib/catalog/server.ts` turns its answers into
the app's types and keeps them in a memory cache for a few minutes;
the cache is limited to 500 entries per server process.
`src/lib/catalog/client.ts` calls the app's endpoints from the islands.

| Folder           | Content                                                              |
| ---------------- | -------------------------------------------------------------------- |
| `src/pages`      | Routes and endpoints, written with design system components only     |
| `src/layouts`    | The document, the frame of the app, collection, account, error pages |
| `src/components` | Svelte components: the header, the player, cards, lists, views       |
| `src/islands`    | Server islands (`server:defer`): the account, the home shelves       |
| `src/lib`        | The Deezer client, the catalog, the stores, cookies and the player   |
| `src/middleware` | Paraglide: the locale of every request                               |
| `src/actions`    | The demo account's server: log in, sign up, reset the password       |

## Astro and compound components

An `.astro` file renders each component on its own, so a part never sees its
root's context. Building blocks (`Heading`, `Text`, `Button`…) work in
`.astro` files; components that need their root's state (every Ark UI
component, compound components) are composed in a Svelte island
(`client:load`, `client:visible`…).

## Fonts

The typefaces of each theme (Instrument Sans, Geist, Instrument Serif; SIL Open Font License), from
`@guillaumecatel/fonts`, served by Astro's font API (`astro.config.ts`), which
preloads those of the theme shown.
