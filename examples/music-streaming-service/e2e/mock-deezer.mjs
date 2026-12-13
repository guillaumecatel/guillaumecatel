/**
 * Deezer's API, answered from memory, so the tests need no network: every list
 * holds a few items, the first one known to the tests (`Test Album`…), the
 * others with long titles that try the layout.
 */
const send = globalThis.fetch

const COVER = '/favicon.svg'
const sizes = (prefix) =>
  Object.fromEntries(
    ['small', 'medium', 'big', 'xl'].map((size) => [
      `${prefix}_${size}`,
      COVER,
    ]),
  )

const LONG = 'Wonderfully Uninterrupted Reverberations (Extended Remaster)'
const name = (title, index) => (index === 0 ? title : `${LONG} ${index}`)
const list = (make, length = 8) => {
  const data = Array.from({ length }, (_, index) => make(index))
  return { data, total: length }
}

const artist = (index = 0) => ({
  id: 9 + index,
  type: 'artist',
  name: name('Test Artist', index),
  nb_album: 12,
  nb_fan: 1_234_567,
  ...sizes('picture'),
})
const album = (index = 0) => ({
  id: 42 + index,
  type: 'album',
  title: name('Test Album', index),
  record_type: index % 2 ? 'single' : 'album',
  release_date: '2020-01-01',
  artist: artist(index),
  ...sizes('cover'),
})
const track = (index = 0) => ({
  id: 1 + index,
  type: 'track',
  title: name('Test Track', index),
  artist: artist(),
  album: album(),
  duration: 180,
  // Answered by the tests that listen (`e2e/journeys.spec.ts`).
  preview: `https://audio.test/${1 + index}.wav`,
})
const playlist = (index = 0) => ({
  id: 70 + index,
  type: 'playlist',
  title: name('Test Playlist', index),
  nb_tracks: 8,
  user: { id: 1, name: 'Test Curator' },
  ...sizes('picture'),
})
const radio = (index = 0) => ({
  id: 50 + index,
  type: 'radio',
  title: name('Test Radio', index),
  ...sizes('picture'),
})

/** Answers by path; `id` is the number in it. */
const ROUTES = [
  [/^\/chart\/\d+\/albums$/, () => list(album)],
  [/^\/chart\/\d+\/playlists$/, () => list(playlist)],
  [/^\/chart\/\d+\/artists$/, () => list(artist)],
  [/^\/chart\/\d+\/tracks$/, () => list(track)],
  [/^\/editorial\/\d+\/selection$/, () => list(album)],
  [/^\/radio$/, () => list(radio)],
  [/^\/radio\/(\d+)$/, (id) => radio(id - 50)],
  [/^\/radio\/\d+\/tracks$/, () => list(track)],
  [/^\/artist\/(\d+)$/, (id) => artist(id - 9)],
  [/^\/artist\/\d+\/top$/, () => list(track)],
  [/^\/artist\/\d+\/albums$/, () => list(album)],
  [/^\/artist\/\d+\/related$/, () => list((index) => artist(index + 1))],
  [
    /^\/album\/(\d+)$/,
    (id) => ({
      ...album(id - 42),
      label: 'Test Label',
      nb_tracks: 8,
      duration: 1440,
      tracks: list(track),
    }),
  ],
  [
    /^\/playlist\/(\d+)$/,
    (id) => ({
      ...playlist(id - 70),
      description: 'A playlist for the tests.',
      creation_date: '2020-01-01 10:00:00',
      duration: 1440,
      creator: { id: 1, name: 'Test Curator' },
      tracks: list(track),
    }),
  ],
  [/^\/track\/(\d+)$/, (id) => track(id - 1)],
  [/^\/search\/artist$/, () => list(artist)],
  [/^\/search\/album$/, () => list(album)],
  [/^\/search\/playlist$/, () => list(playlist)],
  [/^\/search\/track$/, () => list(track)],
]

globalThis.fetch = (input, init) => {
  const url = new URL(input instanceof Request ? input.url : input)
  if (url.origin !== 'https://api.deezer.com') return send(input, init)
  for (const [pattern, answer] of ROUTES) {
    const match = pattern.exec(url.pathname)
    if (match) return Promise.resolve(Response.json(answer(Number(match[1]))))
  }
  throw new Error(`Unexpected Deezer request: ${url.pathname}`)
}
