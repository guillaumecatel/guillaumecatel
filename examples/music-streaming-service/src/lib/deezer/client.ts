/**
 * Client of the public Deezer API: no key, one typed method per endpoint,
 * the errors as `DeezerError`, and the quota (50 requests per 5 seconds per
 * IP) waited out. The API sends no CORS headers for every route: call it
 * from the server (pages, endpoints).
 */
import type {
  Album,
  AlbumDetails,
  Artist,
  ArtistDetails,
  Chart,
  ErrorBody,
  Genre,
  List,
  PictureSize,
  Pictures,
  Playlist,
  PlaylistDetails,
  Radio,
  RadioGenre,
  Track,
} from './types'

export const BASE_URL = 'https://api.deezer.com'

/** Error code of an exceeded quota. */
export const QUOTA_EXCEEDED = 4
/** Error code of an unknown ID. */
export const NOT_FOUND = 800

export interface ClientOptions {
  baseUrl?: string
  /** Times a request over the quota is sent again. */
  retries?: number
  /** Milliseconds before such a retry: the quota spans 5 seconds. */
  retryDelay?: number
  fetch?: typeof fetch
}

export interface PageOptions {
  /** Page size: 25 by default for most lists. */
  limit?: number
  /** Offset of the first item. */
  index?: number
}

type Query = Record<string, string | number | undefined>

/** A failed request: the code and message of the API, or the HTTP status. */
export class DeezerError extends Error {
  readonly code: number

  constructor(code: number, message: string) {
    super(message)
    this.name = 'DeezerError'
    this.code = code
  }

  get notFound() {
    return this.code === NOT_FOUND
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const isError = (body: unknown): body is ErrorBody =>
  typeof body === 'object' && body !== null && 'error' in body

/** URL of a picture in a size: `picture(album, 'cover', 'big')`. */
export const picture = <Prefix extends 'cover' | 'picture'>(
  object: Partial<Pictures<Prefix>>,
  prefix: Prefix,
  size: PictureSize = 'medium',
): string | undefined => object[`${prefix}_${size}`]

export function createClient(options: ClientOptions = {}) {
  const {
    baseUrl = BASE_URL,
    retries = 2,
    retryDelay = 5000,
    fetch: send = fetch,
  } = options

  const url = (path: string, query: Query = {}) => {
    const target = new URL(`${baseUrl}${path}`)
    for (const [name, value] of Object.entries(query)) {
      if (value !== undefined) target.searchParams.set(name, String(value))
    }
    return target
  }

  /** GETs a path, or an API URL (`next` of a list). */
  async function get<Body>(path: string | URL, query?: Query): Promise<Body> {
    const target = path instanceof URL ? path : url(path, query)
    for (let attempt = 0; ; attempt++) {
      const response = await send(target, {
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) {
        throw new DeezerError(response.status, response.statusText)
      }
      const body: unknown = await response.json()
      if (!isError(body)) return body as Body
      if (body.error.code === QUOTA_EXCEEDED && attempt < retries) {
        await sleep(retryDelay)
        continue
      }
      throw new DeezerError(body.error.code, body.error.message)
    }
  }

  const list = <Item>(path: string, options: PageOptions = {}) =>
    get<List<Item>>(path, { limit: options.limit, index: options.index })

  return {
    get,

    /** Charts of a genre (`0`: all): tracks, albums, artists, playlists. */
    chart: (genre = 0, options: PageOptions = {}) =>
      get<Chart>(`/chart/${genre}`, { limit: options.limit }),
    chartAlbums: (genre = 0, options?: PageOptions) =>
      list<Album>(`/chart/${genre}/albums`, options),
    chartPlaylists: (genre = 0, options?: PageOptions) =>
      list<Playlist>(`/chart/${genre}/playlists`, options),
    chartArtists: (genre = 0, options?: PageOptions) =>
      list<Artist>(`/chart/${genre}/artists`, options),
    chartTracks: (genre = 0, options?: PageOptions) =>
      list<Track>(`/chart/${genre}/tracks`, options),

    /** Albums picked by Deezer's editors for a genre (`0`: all). */
    selection: (genre = 0) => list<Album>(`/editorial/${genre}/selection`),
    genres: () => list<Genre>('/genre'),

    /** Every radio: mixes of a genre, an era or a mood, and broadcasts. */
    radios: () => list<Radio>('/radio'),
    /** The music radios (mixes), by genre. */
    radioGenres: () => list<RadioGenre>('/radio/genres'),
    radio: (id: number) => get<Radio>(`/radio/${id}`),
    radioTracks: (id: number, options?: PageOptions) =>
      list<Track>(`/radio/${id}/tracks`, options),

    artist: (id: number) => get<ArtistDetails>(`/artist/${id}`),
    artistAlbums: (id: number, options?: PageOptions) =>
      list<Album>(`/artist/${id}/albums`, options),
    artistTop: (id: number, options?: PageOptions) =>
      list<Track>(`/artist/${id}/top`, options),
    relatedArtists: (id: number, options?: PageOptions) =>
      list<Artist>(`/artist/${id}/related`, options),

    album: (id: number) => get<AlbumDetails>(`/album/${id}`),
    playlist: (id: number) => get<PlaylistDetails>(`/playlist/${id}`),
    playlistTracks: (id: number, options?: PageOptions) =>
      list<Track>(`/playlist/${id}/tracks`, options),
    track: (id: number) => get<Track>(`/track/${id}`),

    searchArtists: (q: string, options?: PageOptions) =>
      get<List<ArtistDetails>>('/search/artist', { q, ...options }),
    searchAlbums: (q: string, options?: PageOptions) =>
      get<List<Album>>('/search/album', { q, ...options }),
    searchPlaylists: (q: string, options?: PageOptions) =>
      get<List<Playlist>>('/search/playlist', { q, ...options }),
    searchTracks: (q: string, options?: PageOptions) =>
      get<List<Track>>('/search/track', { q, ...options }),

    /**
     * Every item of a list, page after page:
     * `for await (const track of client.all(client.playlistTracks(id)))`.
     */
    async *all<Item>(first: Promise<List<Item>>): AsyncGenerator<Item> {
      let page: List<Item> | null = await first
      while (page) {
        yield* page.data
        page = page.next ? await get<List<Item>>(new URL(page.next)) : null
      }
    },
  }
}

export type DeezerClient = ReturnType<typeof createClient>
