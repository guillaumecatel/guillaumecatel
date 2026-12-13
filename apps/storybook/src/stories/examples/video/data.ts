/**
 * Content of the video platform example. Frame is a fictional platform;
 * every channel and video below is made up.
 */
import { m } from '../../../translations/messages.js'
import type { ArtworkKind } from '../shared/Artwork.svelte'
import type { Message } from '../shared/format'

export const PLATFORM = { name: 'Frame' } as const

export type Category = 'design' | 'architecture' | 'music' | 'film' | 'talks'

export const CATEGORIES: { id: Category; label: Message }[] = [
  { id: 'design', label: m.video_category_design },
  { id: 'architecture', label: m.video_category_architecture },
  { id: 'music', label: m.video_category_music },
  { id: 'film', label: m.video_category_film },
  { id: 'talks', label: m.video_category_talks },
]

export interface Video {
  id: string
  title: string
  channel: string
  category: Category
  views: number
  /** Days since publication. */
  age: number
  /** Length in seconds. */
  length: number
  seed: number
  kind: ArtworkKind
}

export const FEATURED: Video & { description: Message; subscribers: number } = {
  id: 'concrete',
  title: 'Concrete, light and silence: a monastery by the sea',
  channel: 'Plan & Section',
  category: 'architecture',
  views: 482113,
  age: 3,
  length: 1462,
  seed: 31,
  kind: 'arcs',
  subscribers: 214000,
  description: m.video_featured_description,
}

export const VIDEOS: Video[] = [
  {
    id: 'grid',
    title: 'The grid is a tool, not a cage',
    channel: 'Swiss Notes',
    category: 'design',
    views: 129400,
    age: 6,
    length: 734,
    seed: 4,
    kind: 'grid',
  },
  {
    id: 'brutal',
    title: 'Why brutalism is back',
    channel: 'Plan & Section',
    category: 'architecture',
    views: 902331,
    age: 21,
    length: 1105,
    seed: 12,
    kind: 'blocks',
  },
  {
    id: 'modular',
    title: 'Live: modular synth session at dawn',
    channel: 'Tape Loop',
    category: 'music',
    views: 58210,
    age: 2,
    length: 3301,
    seed: 7,
    kind: 'waves',
  },
  {
    id: 'frames',
    title: 'Every frame a still life',
    channel: 'Long Take',
    category: 'film',
    views: 311045,
    age: 45,
    length: 1288,
    seed: 15,
    kind: 'bars',
  },
  {
    id: 'type',
    title: 'Drawing a typeface in 30 days',
    channel: 'Swiss Notes',
    category: 'design',
    views: 77412,
    age: 12,
    length: 1844,
    seed: 26,
    kind: 'arcs',
  },
  {
    id: 'houses',
    title: 'Small houses, big ideas',
    channel: 'Plan & Section',
    category: 'architecture',
    views: 1203556,
    age: 90,
    length: 962,
    seed: 33,
    kind: 'blocks',
  },
  {
    id: 'craft',
    title: 'On craft and patience',
    channel: 'Open Studio',
    category: 'talks',
    views: 43980,
    age: 8,
    length: 2710,
    seed: 2,
    kind: 'sphere',
  },
  {
    id: 'score',
    title: 'Scoring a silent film',
    channel: 'Tape Loop',
    category: 'music',
    views: 190220,
    age: 30,
    length: 1512,
    seed: 18,
    kind: 'orbit',
  },
  {
    id: 'colour',
    title: 'The case for black and white',
    channel: 'Long Take',
    category: 'film',
    views: 266781,
    age: 400,
    length: 845,
    seed: 9,
    kind: 'sphere',
  },
  {
    id: 'systems',
    title: 'Design systems that age well',
    channel: 'Open Studio',
    category: 'talks',
    views: 88103,
    age: 15,
    length: 2244,
    seed: 41,
    kind: 'grid',
  },
  {
    id: 'stairs',
    title: 'A short history of the staircase',
    channel: 'Plan & Section',
    category: 'architecture',
    views: 640290,
    age: 60,
    length: 1320,
    seed: 50,
    kind: 'orbit',
  },
  {
    id: 'posters',
    title: 'Posters without color',
    channel: 'Swiss Notes',
    category: 'design',
    views: 102877,
    age: 4,
    length: 620,
    seed: 61,
    kind: 'bars',
  },
]
