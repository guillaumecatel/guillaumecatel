/**
 * Content of the audio player example. Tonal is a fictional streaming app;
 * every artist, album, playlist and track below is made up.
 */
import type { LucideIcon } from '@lucide/svelte'
import HouseIcon from '@lucide/svelte/icons/house'
import LibraryIcon from '@lucide/svelte/icons/library'
import SearchIcon from '@lucide/svelte/icons/search'

import { m } from '../../../translations/messages.js'
import type { ArtworkKind } from '../shared/Artwork.svelte'
import type { Message } from '../shared/format'

export const APP = { name: 'Tonal' } as const

/** Views of the app, switched without a router. */
export type View =
  | { name: 'home' }
  | { name: 'search' }
  | { name: 'library' }
  | { name: 'collection'; id: string }

export const NAVIGATION: {
  id: 'home' | 'search' | 'library'
  label: Message
  icon: LucideIcon
}[] = [
  { id: 'home', label: m.audio_nav_home, icon: HouseIcon },
  { id: 'search', label: m.audio_nav_search, icon: SearchIcon },
  { id: 'library', label: m.audio_nav_library, icon: LibraryIcon },
]

export interface Track {
  title: string
  artist: string
  plays: number
  /** Length in seconds. */
  length: number
}

export interface Collection {
  id: string
  type: 'album' | 'playlist'
  title: string
  /** Artist of an album, curator of a playlist. */
  artist: string
  year: number
  seed: number
  kind: ArtworkKind
  tracks: Track[]
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'low-tides',
    type: 'album',
    title: 'Low Tides',
    artist: 'Mira Aalto',
    year: 2026,
    seed: 21,
    kind: 'orbit',
    tracks: [
      { title: 'Undertow', artist: 'Mira Aalto', plays: 1204331, length: 252 },
      { title: 'Salt Glass', artist: 'Mira Aalto', plays: 984112, length: 218 },
      {
        title: 'Harbour Lights',
        artist: 'Mira Aalto, Oren Vale',
        plays: 2310874,
        length: 301,
      },
      { title: 'Ebb', artist: 'Mira Aalto', plays: 412908, length: 96 },
      {
        title: 'Grey Water',
        artist: 'Mira Aalto',
        plays: 701455,
        length: 264,
      },
      { title: 'Lantern', artist: 'Mira Aalto', plays: 558021, length: 233 },
      {
        title: 'Slow Current',
        artist: 'Mira Aalto, Ines Kaur',
        plays: 1890223,
        length: 287,
      },
      { title: 'Moorings', artist: 'Mira Aalto', plays: 330617, length: 205 },
      {
        title: 'Low Tides',
        artist: 'Mira Aalto',
        plays: 2954101,
        length: 342,
      },
    ],
  },
  {
    id: 'glass-hours',
    type: 'album',
    title: 'Glass Hours',
    artist: 'Oren Vale',
    year: 2025,
    seed: 44,
    kind: 'arcs',
    tracks: [
      { title: 'Prism', artist: 'Oren Vale', plays: 803221, length: 231 },
      {
        title: 'Daylight Room',
        artist: 'Oren Vale',
        plays: 512044,
        length: 274,
      },
      { title: 'Afterimage', artist: 'Oren Vale', plays: 1402312, length: 198 },
      {
        title: 'Clear Weather',
        artist: 'Oren Vale',
        plays: 288190,
        length: 316,
      },
      { title: 'Glass Hours', artist: 'Oren Vale', plays: 941877, length: 402 },
    ],
  },
  {
    id: 'field-notes',
    type: 'album',
    title: 'Field Notes',
    artist: 'Ines Kaur',
    year: 2024,
    seed: 63,
    kind: 'bars',
    tracks: [
      { title: 'Birch', artist: 'Ines Kaur', plays: 221873, length: 187 },
      { title: 'Low Sun', artist: 'Ines Kaur', plays: 640102, length: 255 },
      {
        title: 'Path to the Lake',
        artist: 'Ines Kaur',
        plays: 1121001,
        length: 299,
      },
      { title: 'Moss', artist: 'Ines Kaur', plays: 98012, length: 142 },
      {
        title: 'Evening Field',
        artist: 'Ines Kaur',
        plays: 455320,
        length: 268,
      },
      { title: 'Last Light', artist: 'Ines Kaur', plays: 732118, length: 331 },
    ],
  },
  {
    id: 'night-drive',
    type: 'playlist',
    title: 'Night Drive',
    artist: 'Tonal',
    year: 2026,
    seed: 3,
    kind: 'waves',
    tracks: [
      { title: 'Afterimage', artist: 'Oren Vale', plays: 1402312, length: 198 },
      { title: 'Undertow', artist: 'Mira Aalto', plays: 1204331, length: 252 },
      { title: 'Neon Rain', artist: 'Kaito Mori', plays: 2088410, length: 223 },
      { title: 'Last Light', artist: 'Ines Kaur', plays: 732118, length: 331 },
      { title: 'Overpass', artist: 'Lumen', plays: 377210, length: 245 },
    ],
  },
  {
    id: 'slow-mornings',
    type: 'playlist',
    title: 'Slow Mornings',
    artist: 'Tonal',
    year: 2026,
    seed: 8,
    kind: 'sphere',
    tracks: [
      { title: 'Birch', artist: 'Ines Kaur', plays: 221873, length: 187 },
      {
        title: 'Daylight Room',
        artist: 'Oren Vale',
        plays: 512044,
        length: 274,
      },
      { title: 'Salt Glass', artist: 'Mira Aalto', plays: 984112, length: 218 },
      { title: 'Steam', artist: 'Anouk Bel', plays: 156220, length: 206 },
    ],
  },
]

/** A track of a collection, by position. */
export interface TrackRef {
  collection: string
  index: number
}

export const trackKey = (ref: TrackRef) => `${ref.collection}:${ref.index}`

/**
 * Order of each collection when shuffle is on: fixed, so the example is
 * reproducible.
 */
export const shuffled = (count: number) => {
  const indexes = Array.from({ length: count }, (_, index) => index)
  return [
    ...indexes.filter((index) => index % 2 === 1).reverse(),
    ...indexes.filter((index) => index % 2 === 0),
  ]
}

export type RepeatMode = 'off' | 'all' | 'one'

/** Repeat modes, in the order the repeat button cycles through them. */
export const REPEAT_MODES: RepeatMode[] = ['off', 'all', 'one']

/** Tracks saved by the listener when the page opens. */
export const LIKED = ['low-tides:2', 'low-tides:6', 'glass-hours:2']

/** Collections saved to the library when the page opens. */
export const SAVED = [
  'low-tides',
  'night-drive',
  'slow-mornings',
  'field-notes',
]
