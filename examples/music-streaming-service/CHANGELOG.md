# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-27

### Added

- The cover of an album, a playlist, an artist or a mix goes from its card to its
  page, and back. The pages fade at the pace of the theme, and change at once with
  the reduced motion of the settings
- Every page opened comes in reading order: its texts, its tracks row by row, its
  cards one by one, the fans of an artist counting up. What is below comes as it is
  scrolled to. Going back shows the page as it was left
- The results come in again when a tab of the search, or a filter or the sort of the
  library, changes them
- The bar of the player slides up over the page, which no longer jumps to make room
- The player opens part by part (record, title, controls), and the title of the
  next track comes word by word

### Fixed

- The stylesheet only holds the classes of the components the app uses, as
  intended: it had those of the whole library. It weighs 30 kB instead of 35, and
  its budget goes down to 31

## [0.1.1] - 2026-12-16

### Fixed

- `bun run typecheck` checks the props of the design system components in the
  `.astro` pages: a wrong one was accepted without a word

## [0.1.0] - 2026-12-16

### Added

- A Docker image, which the CI builds and pushes to the GitHub registry: the
  server runs without `node_modules` and takes its address from its proxy
- Browser tests of the main journeys: play, search, sign in
- Budgets in the CI: the weight of the pages, their layout shifts, axe's
  accessibility rules in light and dark, the tags search engines read
- Layout tests of twelve pages in the three themes, from right to left and from
  320px to 1280px wide, on a mock of Deezer's API
- Line coverage reporting and a badge for code loaded by Bun unit tests
- An offline page listing up to 30 previously visited public catalog copies;
  account and library data and audio stay out of the service worker cache
- Svelte DevTools in development, at `/.svelte-devtools/`
- Tonal rebuilt on the public Deezer API: a typed client on the server, its
  quota waited out, a memory cache, and endpoints for the islands (queue,
  search, preview)
- App frame: resizable sidebar with the main menu and the library (its
  playlists, albums and artists, each group folded or unfolded and kept so
  for the session; a cover plays its collection and shows when it plays;
  the groups scroll under the heading, their edges faded; narrowed to icons,
  every cover, centered),
  a
  button collapsing it to icons and opening it back, its width kept for the
  session (a cookie the server renders it with), bottom tab bar on small
  screens, a header with search as you type and the
  account menus
- Home page: playlists, trending artists, albums, mixes, new releases,
  rock and jazz: the first shelf rendered with the page, its first covers
  loaded first; the others server islands with a skeleton of their size
- Tooltips naming every icon-only control on hover and focus (header,
  sidebar, player, collection actions, shelves, toasts), the sidebar's links
  and covers once narrowed to icons; play, pause and what plays go without
- Header and queue surfaces in the look of the library: notifications in a
  popover (an icon per notification, how long ago, a dot while unread, all
  marked as read at once), the account menu headed by the member (avatar,
  name, email, plan), search results with the library's covers, three per
  group and a last row to every result, its own clear button; the queue's
  rows play from their cover, the playing one with its audio lines
- Icons changing with a state swap with a transition: play and pause, the
  audio lines, mute, repeat, the notifications bell, the sidebar toggle
- Album and playlist pages: play, save, share, go to the artist, the track
  list; artist pages: popular tracks, albums, singles and related artists
- Search page: tracks, artists, albums, playlists and mixes in tabs, the
  query and the tab in the URL; the mixes are searched on the server in the
  list of every radio, as Deezer's radio search finds none
- Library: albums and playlists saved and artists followed, kept in a
  cookie so the server renders it; filter, sort, undo
- Mixes (Deezer's radios): their page, and endless play, the player
  drawing more tracks as the queue runs low
- Liked tracks: a heart on every row and in the player, their page
  (`/library/liked`) and an entry first in the library, kept in a cookie
- Player: previews played by the design system `MediaPlayer`, previous and
  next, shuffle, repeat, seek, volume and the queue; the play buttons of the
  cards and rows show what plays
- Opened player: the cover blurred over the viewport and a record that
  turns while it plays; it is the page of its track (`/track/:id`), pushed
  over the page or rendered by the server for a shared link
- Player kept across reloads, paused at its position; Media Session; a new
  preview URL when one expires
- Settings page: theme, density, style and motion, kept in a cookie and set
  on `<html>` by the server; the language
- Demo account: log in, sign up and sign out (a cookie the server reads,
  the header rendered again), notifications marked as read one by one or
  all at once (a cookie too), and the bell showing new ones
- Account pages: log in (`/login`), sign up (`/signup`) and reset the
  password (`/reset-password`, then its mailed link), their fields checked
  as the member types and again by Astro Actions; Google, Apple, GitHub and
  Microsoft simulated; back to the page they were opened from, the header
  showing the member's name
- Play on a device: the browser's picker (Remote Playback API, AirPlay in
  Safari), or a toast saying why it cannot
- Logo: three upright waves (Lucide's `waves-vertical`), in the header,
  the favicons (SVG following the system's theme, ICO) and the install
  icons (192 and 512 px, maskable, Apple touch icon)
- French, English and Arabic (right to left), with Paraglide
- 404 and 500 pages in the frame of the app

### Changed

- Settings, search, library and the offline page have a smaller title than an
  album or an artist; section titles are larger, the sidebar's smaller
- The sign-in providers are tinted buttons, no longer outlined like the fields
- English is the language of the addresses without a prefix; French moves to `/fr`
- The settings choose the theme (Bauhaus, Cherry Blossom, Mondrian), the mode (system, light,
  dark) and the contrast (system, high, soft) separately; a high
  contrast is available in dark, and follows the system
- Covers follow the corners of the theme: square in Bauhaus and Mondrian, round in Cherry Blossom
- The default theme of the settings is named Bauhaus, with an acid green
  accent for the states; the logo is ink on acid green, the app icons acid
  green on black

### Fixed

- The addresses, the offline pages and the settings follow the languages and the
  themes of the project: without Arabic, the service worker no longer fails to
  install
- The settings put each label above its choices on a phone, where it was cut
- On a 320px screen, the theme choice and the tabs of the search stay in the page
- The focus ring of the library's groups, in the sidebar, is no longer cut
- Arabic reads from right to left everywhere: tabs, shelves, search, library and
  choices were still laid out from left to right. The player keeps its timeline
  from left to right, and titles in another language are cut at their own end
- "Next", pressed while a track still loads, plays the next one instead of
  stopping the music
- The sign-in pages have a main landmark, and the sidebar's groups are no longer
  landmarks named like sections of the page
- Restoring a shuffled player keeps its remaining queue when shuffle is disabled
- Bound the catalog cache and prevent an older failed request evicting its replacement
- Report a failed or unavailable clipboard instead of claiming the link was copied
- Images at the size they are shown: covers and pictures asked of the
  Deezer CDN in WebP at the widths of their layout (`srcset` and `sizes`,
  a JPEG fallback), not a 1000 px JPEG scaled down in the browser; the
  cover of a page (album, playlist, artist, radio, first home shelf) loaded
  first, eager and with a high priority, from the HTML; an item without a
  picture shows Deezer's default one the same way
- A lighter first load on a phone: the fonts served by Astro's font API,
  Instrument Sans preloaded from the HTML and a fallback font adjusted to
  its metrics, no other family loaded; a stylesheet a third smaller,
  with the classes of the design system's modules the app imports alone (a
  test keeps the list); the notifications and the account menu hydrated
  once the page is idle; each island with its own messages only, named in
  full, not every message of the app; the islands' code in some forty
  files per page instead of eighty, the page scripts apart from it; the
  home's shelves below the fold not preloaded, fetched once the stylesheet
  is in, so the first covers get the bandwidth
- No more unused preloads of server islands (a browser warning on every
  page): Astro renders some islands twice, the preload of the first leading
  nowhere, now dropped from the page; on a client navigation, the islands
  of the kept header lose theirs too
- The arrows of a home shelf scroll that shelf, not the first: the shelves,
  server islands, gave their carousels and headings the same ids
- Production build: Astro 7.5.0 (and `@astrojs/node` 11.2.0,
  `@astrojs/svelte` 9.1.7). Astro 7.4.12 installed with
  `@astrojs/vite-plugin-astro` 0.1.5 looked the scripts of components up
  under another path than the build stored them, so `App.astro`'s script
  (the scroll of `Shell.Main`) was missing from every page, with an
  "Unable to resolve" error on each request
