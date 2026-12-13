/**
 * The catalog from the Deezer API, on the server only (the API sends no
 * CORS headers): pages and server islands call it, the browser never does.
 * Every call goes through the memory cache.
 */
import { cached, MINUTE } from '#/lib/cache'
import {
  type Album,
  type Artist,
  createClient,
  DeezerError,
  type Playlist,
  type Radio,
  type Track,
} from '#/lib/deezer'
import type { LibraryRef } from '#/lib/library'

import type {
  ArtistPage,
  Collection,
  CollectionSummary,
  CollectionTrack,
  CollectionType,
  LibraryItem,
  RadioPage,
  SearchResults,
  TrackPage,
} from './types'
import { artistItem, collectionItem } from './types'

const deezer = createClient()

/** The previews are signed for a while: entries live a few minutes. */
const TTL = 10 * MINUTE

const toTrack = (track: Track): CollectionTrack => ({
  id: String(track.id),
  title: track.title,
  artist: track.artist.name,
  artistId: String(track.artist.id),
  album: track.album.title,
  albumId: String(track.album.id),
  cover: track.album.cover_medium,
  duration: track.duration,
  src: track.preview,
})

const paragraphs = (text: string) =>
  text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)

const loadAlbum = async (id: number): Promise<Collection> => {
  const album = await deezer.album(id)
  return {
    id: String(album.id),
    type: 'album',
    title: album.title,
    artist: album.artist.name,
    artistId: String(album.artist.id),
    cover: album.cover_xl,
    thumbnail: album.cover_medium,
    year: Number(album.release_date.slice(0, 4)),
    description: [],
    label: album.label,
    date: album.release_date,
    trackCount: album.nb_tracks,
    duration: album.duration,
    // The tracks of an album hold a simplified album, without its covers.
    tracks: album.tracks.data.map((track) => ({
      ...toTrack(track),
      album: album.title,
      albumId: String(album.id),
      cover: album.cover_medium,
    })),
  }
}

const loadPlaylist = async (id: number): Promise<Collection> => {
  const playlist = await deezer.playlist(id)
  const date = playlist.creation_date.slice(0, 10)
  return {
    id: String(playlist.id),
    type: 'playlist',
    title: playlist.title,
    artist: playlist.creator.name,
    cover: playlist.picture_xl,
    thumbnail: playlist.picture_medium,
    year: Number(date.slice(0, 4)),
    description: paragraphs(playlist.description),
    date,
    trackCount: playlist.nb_tracks,
    duration: playlist.duration,
    tracks: playlist.tracks.data.map(toTrack),
  }
}

/** An album or a playlist, or `null` when Deezer does not know its id. */
export const getCollection = async (
  type: CollectionType,
  id: string,
): Promise<Collection | null> => {
  const number = Number(id)
  if (!Number.isSafeInteger(number) || number <= 0) return null
  try {
    return await cached(`${type}:${id}`, TTL, () =>
      type === 'album' ? loadAlbum(number) : loadPlaylist(number),
    )
  } catch (error) {
    if (error instanceof DeezerError && error.notFound) return null
    throw error
  }
}

/**
 * A track, played within its album (the tracks after it), or `null` when
 * Deezer does not know its id.
 */
export const getTrack = async (id: string): Promise<TrackPage | null> => {
  const number = Number(id)
  if (!Number.isSafeInteger(number) || number <= 0) return null
  let track: Track
  try {
    track = await cached(`track:${id}`, TTL, () => deezer.track(number))
  } catch (error) {
    if (error instanceof DeezerError && error.notFound) return null
    throw error
  }
  const source = `album/${track.album.id}`
  const album = await getCollection('album', String(track.album.id))
  const index = album?.tracks.findIndex((item) => item.id === id) ?? -1
  if (!album || index < 0) {
    return {
      track: { ...toTrack(track), cover: track.album.cover_xl },
      upNext: [],
      source,
    }
  }
  const current = album.tracks[index] as CollectionTrack
  return {
    // The album page's cover, large enough for the opened player.
    track: { ...current, cover: album.cover },
    upNext: album.tracks.slice(index + 1),
    source,
  }
}

const albumSummary = (album: Album): CollectionSummary => ({
  id: String(album.id),
  type: 'album',
  title: album.title,
  description: album.artist?.name ?? '',
  cover: album.cover_medium,
})

const playlistSummary = (playlist: Playlist): CollectionSummary => ({
  id: String(playlist.id),
  type: 'playlist',
  title: playlist.title,
  description: playlist.user.name,
  cover: playlist.picture_medium,
})

const radioSummary = (radio: Radio): CollectionSummary => ({
  id: String(radio.id),
  type: 'radio',
  title: radio.title,
  description: '',
  cover: radio.picture_medium,
})

const artistSummary = (artist: Artist): CollectionSummary => ({
  id: String(artist.id),
  type: 'artist',
  title: artist.name,
  description: '',
  cover: artist.picture_medium,
})

/** The shelves of the home page. */
export type Shelf =
  | 'top-albums'
  | 'top-playlists'
  | 'top-artists'
  /** Albums picked by Deezer's editors. */
  | 'selection'
  /** Mixes of a genre, an era or a mood. */
  | 'radios'

/**
 * A shelf of the home page; the charts of a genre (`genre`, Deezer's id),
 * or of every genre (`0`).
 */
export const getShelf = (shelf: Shelf, genre = 0, limit = 12) =>
  cached(`shelf:${shelf}:${genre}:${limit}`, TTL, async () => {
    switch (shelf) {
      case 'top-playlists':
        return (await deezer.chartPlaylists(genre, { limit })).data.map(
          playlistSummary,
        )
      case 'top-artists':
        return (await deezer.chartArtists(genre, { limit })).data.map(
          artistSummary,
        )
      case 'top-albums':
        return (await deezer.chartAlbums(genre, { limit })).data.map(
          albumSummary,
        )
      case 'radios':
        return (await deezer.radios()).data.slice(0, limit).map(radioSummary)
      case 'selection':
        return (await deezer.selection(genre)).data
          .slice(0, limit)
          .map(albumSummary)
    }
  })

const loadItem = async ({ type, id }: LibraryRef) => {
  if (type === 'artist') {
    const artist = await getArtist(id)
    return artist && artistItem(artist)
  }
  const collection = await getCollection(type, id)
  return collection && collectionItem(collection)
}

/**
 * The library of the member, from the references of its cookie (see
 * `#/lib/library`), in their order; those the catalog lost are left out.
 */
export const getLibrary = async (
  refs: LibraryRef[],
): Promise<LibraryItem[]> => {
  const items = await Promise.all(
    refs.map((ref) => loadItem(ref).catch(() => null)),
  )
  return items.filter((item) => item !== null)
}

/**
 * Tracks by id, in their order (the liked tracks): one call each, kept
 * a while; a track Deezer no longer has is left out.
 */
export const getTracks = async (
  ids: readonly string[],
): Promise<CollectionTrack[]> => {
  const tracks = await Promise.all(
    ids.map((id) =>
      cached(`track:${id}`, TTL, async () =>
        toTrack(await deezer.track(Number(id))),
      ).catch(() => null),
    ),
  )
  return tracks.filter((track) => track !== null)
}

/** The number of tracks a radio draws at a time. */
const RADIO_DRAW = 25

/**
 * Tracks drawn from a radio: new ones each call (never cached), so a radio
 * plays on, endless.
 */
export const drawRadio = async (id: string): Promise<CollectionTrack[]> => {
  const number = Number(id)
  if (!Number.isSafeInteger(number) || number <= 0) return []
  const page = await deezer.radioTracks(number, { limit: RADIO_DRAW })
  return page.data.map(toTrack)
}

/** A radio and what it plays now; `null` when Deezer does not know it. */
export const getRadio = async (id: string): Promise<RadioPage | null> => {
  const number = Number(id)
  if (!Number.isSafeInteger(number) || number <= 0) return null
  try {
    const [radio, tracks] = await Promise.all([
      cached(`radio:${id}`, TTL, () => deezer.radio(number)),
      drawRadio(id),
    ])
    return {
      id,
      title: radio.title,
      picture: radio.picture_xl,
      tracks,
    }
  } catch (error) {
    if (error instanceof DeezerError && error.notFound) return null
    throw error
  }
}

/** Every radio, in one call: Deezer lists them all at once. */
const allRadios = () =>
  cached('radios', TTL, async () => (await deezer.radios()).data)

/** Lower case, without accents: `Années` matches `annees`. */
const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/**
 * The mixes whose title holds the query: Deezer's `/search/radio` finds
 * none, so the list of every radio is searched here.
 */
export const searchRadios = async (query: string, limit: number) => {
  const q = fold(query)
  return (await allRadios())
    .filter((radio) => fold(radio.title).includes(q))
    .slice(0, limit)
    .map(radioSummary)
}

/** The longest query sent to Deezer. */
export const MAX_QUERY_LENGTH = 100

/** Tracks, artists, albums, playlists and mixes matching a query (5 calls). */
export const search = (query: string, limit = 4): Promise<SearchResults> => {
  const q = query.trim().slice(0, MAX_QUERY_LENGTH)
  return cached(`search:${q.toLowerCase()}:${limit}`, TTL, async () => {
    const [tracks, artists, albums, playlists, radios] = await Promise.all([
      deezer.searchTracks(q, { limit }),
      deezer.searchArtists(q, { limit }),
      deezer.searchAlbums(q, { limit }),
      deezer.searchPlaylists(q, { limit }),
      searchRadios(q, limit),
    ])
    return {
      tracks: tracks.data.map(toTrack),
      artists: artists.data.map(artistSummary),
      albums: albums.data.map(albumSummary),
      playlists: playlists.data.map(playlistSummary),
      radios,
    }
  })
}

/** Albums of an artist on its page: the year in place of the artist. */
const discographySummary = (album: Album): CollectionSummary => ({
  ...albumSummary(album),
  description: album.release_date?.slice(0, 4) ?? '',
})

const isAlbum = (album: Album) =>
  album.record_type === 'album' || album.record_type === 'compile'

const loadArtist = async (id: number): Promise<ArtistPage> => {
  const [artist, top, albums, related] = await Promise.all([
    deezer.artist(id),
    deezer.artistTop(id, { limit: 10 }),
    deezer.artistAlbums(id, { limit: 100 }),
    deezer.relatedArtists(id, { limit: 12 }),
  ])
  // The latest first; Deezer lists them so, but not always.
  const releases = [...albums.data].sort((a, b) =>
    (b.release_date ?? '').localeCompare(a.release_date ?? ''),
  )
  return {
    id: String(artist.id),
    name: artist.name,
    picture: artist.picture_xl,
    thumbnail: artist.picture_medium,
    fans: artist.nb_fan,
    albumCount: artist.nb_album,
    top: top.data.map(toTrack),
    albums: releases.filter(isAlbum).map(discographySummary),
    singles: releases
      .filter((album) => !isAlbum(album))
      .map(discographySummary),
    related: related.data.map(artistSummary),
  }
}

/** An artist, or `null` when Deezer does not know its id. */
export const getArtist = async (id: string): Promise<ArtistPage | null> => {
  const number = Number(id)
  if (!Number.isSafeInteger(number) || number <= 0) return null
  try {
    return await cached(`artist:${id}`, TTL, () => loadArtist(number))
  } catch (error) {
    if (error instanceof DeezerError && error.notFound) return null
    throw error
  }
}

/**
 * A fresh preview URL for a track: Deezer signs them for 15 minutes, so a
 * long queue, or one restored, finds some expired. Cached a minute only.
 */
export const getPreview = async (id: string): Promise<string | null> => {
  const number = Number(id)
  if (!Number.isSafeInteger(number) || number <= 0) return null
  try {
    return await cached(
      `preview:${id}`,
      MINUTE,
      async () => (await deezer.track(number)).preview,
    )
  } catch (error) {
    if (error instanceof DeezerError && error.notFound) return null
    throw error
  }
}
