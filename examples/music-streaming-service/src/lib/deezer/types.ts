/**
 * Objects of the Deezer API (https://developers.deezer.com/api), as the
 * endpoints the app uses return them. Lists hold the simplified objects:
 * the fields below are those every list sends.
 */

export type PictureSize = 'small' | 'medium' | 'big' | 'xl'

/** Pictures in 4 sizes: 56, 250, 500 and 1000 pixels (`cover_medium`…). */
export type Pictures<Prefix extends 'cover' | 'picture'> = {
  [Key in `${Prefix}_${PictureSize}`]: string
}

export interface Artist extends Pictures<'picture'> {
  id: number
  type: 'artist'
  name: string
  link?: string
}

/** An artist with its counts (`/artist/{id}`, the search). */
export interface ArtistDetails extends Artist {
  nb_album: number
  nb_fan: number
}

export type RecordType = 'album' | 'single' | 'ep' | 'compile' | (string & {})

export interface Album extends Pictures<'cover'> {
  id: number
  type: 'album'
  title: string
  link?: string
  record_type: RecordType
  explicit_lyrics: boolean
  /** In the lists of an artist only: the artist is known. */
  artist?: Artist
  /** `2026-05-14`, in the lists of an artist. */
  release_date?: string
}

export interface Track {
  id: number
  type: 'track'
  title: string
  title_short: string
  link: string
  /** Seconds. */
  duration: number
  rank: number
  explicit_lyrics: boolean
  /** A 30-second MP3, its URL signed for a while. */
  preview: string
  artist: Artist
  album: Album
}

export interface Playlist extends Pictures<'picture'> {
  id: number
  type: 'playlist'
  title: string
  link: string
  nb_tracks: number
  /** Its curator. */
  user: { id: number; name: string }
}

/** An album with its details and its tracks (`/album/{id}`). */
export interface AlbumDetails extends Album {
  artist: Artist
  label: string
  /** `2026-05-14`. */
  release_date: string
  nb_tracks: number
  /** Seconds. */
  duration: number
  tracks: List<Track>
}

/** A playlist with its details and its first tracks (`/playlist/{id}`). */
export interface PlaylistDetails extends Playlist {
  description: string
  /** `2016-11-22 14:53:30`. */
  creation_date: string
  /** Seconds. */
  duration: number
  /** Its curator. */
  creator: { id: number; name: string }
  tracks: List<Track>
}

/** A radio: an endless mix of a genre, an era or a mood. */
export interface Radio extends Pictures<'picture'> {
  id: number
  type: 'radio'
  title: string
}

/** The radios of a music genre. */
export interface RadioGenre {
  id: number
  title: string
  radios: Radio[]
}

export interface Genre extends Pictures<'picture'> {
  id: number
  type: 'genre'
  name: string
}

/** A page of a list: `next` is the API URL of the following one. */
export interface List<Item> {
  data: Item[]
  total?: number
  next?: string
}

/** Charts of a genre (`0`: every genre), 10 items of each by default. */
export interface Chart {
  tracks: List<Track>
  albums: List<Album>
  artists: List<Artist>
  playlists: List<Playlist>
}

/**
 * Deezer answers errors with a 200: `{ error }` in place of the body.
 * Code 4 is the quota (50 requests per 5 seconds), 800 an unknown ID.
 */
export interface ErrorBody {
  error: { type: string; message: string; code: number }
}
