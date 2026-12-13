/**
 * Content of the art museum example. Musée Contour is a fictional museum;
 * every artist and artwork below is made up.
 */
import { m } from '../../../translations/messages.js'
import type { ArtworkKind } from '../shared/Artwork.svelte'
import type { Message } from '../shared/format'

export const MUSEUM = { name: 'Musée Contour' } as const

export type Medium = 'painting' | 'sculpture' | 'photography' | 'print'

export const MEDIA: { id: Medium; label: Message }[] = [
  { id: 'painting', label: m.museum_medium_painting },
  { id: 'sculpture', label: m.museum_medium_sculpture },
  { id: 'photography', label: m.museum_medium_photography },
  { id: 'print', label: m.museum_medium_print },
]

export const mediumLabel = (id: Medium): string =>
  MEDIA.find((medium) => medium.id === id)?.label() ?? id

export interface Work {
  id: string
  title: string
  artist: string
  year: string
  medium: Medium
  /** Height × width (× depth), in centimetres. */
  dimensions: string
  room: number
  accession: string
  seed: number
  kind: ArtworkKind
}

export const WORKS: Work[] = [
  {
    id: 'grey-3',
    title: 'Study in Grey No. 3',
    artist: 'Agnès Morel',
    year: '1962',
    medium: 'painting',
    dimensions: '120 × 96',
    room: 4,
    accession: 'MC.1978.12',
    seed: 3,
    kind: 'blocks',
  },
  {
    id: 'standing-form',
    title: 'Standing Form',
    artist: 'Tomas Halvorsen',
    year: '1971',
    medium: 'sculpture',
    dimensions: '182 × 40 × 40',
    room: 2,
    accession: 'MC.1984.03',
    seed: 8,
    kind: 'sphere',
  },
  {
    id: 'harbour',
    title: 'Harbour, Early Morning',
    artist: 'Yoko Arai',
    year: '1958',
    medium: 'photography',
    dimensions: '40 × 50',
    room: 6,
    accession: 'MC.2001.44',
    seed: 13,
    kind: 'waves',
  },
  {
    id: 'rhythm',
    title: 'Rhythm in Four Parts',
    artist: 'Lena Brandt',
    year: '1929',
    medium: 'print',
    dimensions: '56 × 42',
    room: 1,
    accession: 'MC.1966.08',
    seed: 21,
    kind: 'arcs',
  },
  {
    id: 'interference',
    title: 'Interference',
    artist: 'Paolo Ferri',
    year: '1967',
    medium: 'painting',
    dimensions: '150 × 150',
    room: 4,
    accession: 'MC.1990.21',
    seed: 34,
    kind: 'orbit',
  },
  {
    id: 'column',
    title: 'Column (Broken)',
    artist: 'Tomas Halvorsen',
    year: '1976',
    medium: 'sculpture',
    dimensions: '210 × 35 × 35',
    room: 2,
    accession: 'MC.1984.07',
    seed: 55,
    kind: 'bars',
  },
  {
    id: 'field',
    title: 'Field of Points',
    artist: 'Agnès Morel',
    year: '1970',
    medium: 'print',
    dimensions: '70 × 70',
    room: 1,
    accession: 'MC.1979.02',
    seed: 89,
    kind: 'grid',
  },
  {
    id: 'stairwell',
    title: 'Stairwell, Lisbon',
    artist: 'Yoko Arai',
    year: '1963',
    medium: 'photography',
    dimensions: '50 × 40',
    room: 6,
    accession: 'MC.2001.51',
    seed: 144,
    kind: 'arcs',
  },
]

export const EXHIBITION = {
  title: 'Lines of Silence',
  start: '2026-10-08',
  end: '2027-04-12',
  room: m.museum_exhibition_rooms,
  text: m.museum_exhibition_text,
  seed: 233,
  kind: 'orbit' as ArtworkKind,
}

export const UPCOMING: {
  title: string
  start: string
  end: string
  room: Message
}[] = [
  {
    title: 'Paper Architecture',
    start: '2027-05-06',
    end: '2027-09-20',
    room: m.museum_room_gallery,
  },
  {
    title: 'The Grey Years, 1955–1970',
    start: '2027-10-14',
    end: '2028-02-28',
    room: m.museum_room_hall,
  },
]

export const TICKETS: { id: string; label: Message; price: number }[] = [
  { id: 'adult', label: m.museum_ticket_adult, price: 16 },
  { id: 'reduced', label: m.museum_ticket_reduced, price: 9 },
  { id: 'youth', label: m.museum_ticket_youth, price: 0 },
]
