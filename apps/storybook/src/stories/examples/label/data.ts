/**
 * Content of the music label example. Strata is a fictional record label;
 * every artist, release and venue below is made up.
 */
import { m } from '../../../translations/messages.js'
import type { ArtworkKind } from '../shared/Artwork.svelte'
import { at, type Message } from '../shared/format'

export const LABEL = { name: 'Strata' } as const

export type Format = 'vinyl' | 'digital'

export interface Release {
  catalog: string
  title: string
  artist: string
  year: number
  formats: Format[]
  seed: number
  kind: ArtworkKind
}

export const RELEASES: Release[] = [
  {
    catalog: 'STR-024',
    title: 'Sediment',
    artist: 'Basalt',
    year: 2026,
    formats: ['vinyl', 'digital'],
    seed: 24,
    kind: 'sphere',
  },
  {
    catalog: 'STR-023',
    title: 'Fault Lines',
    artist: 'Yuna Mori',
    year: 2026,
    formats: ['digital'],
    seed: 23,
    kind: 'waves',
  },
  {
    catalog: 'STR-022',
    title: 'Igneous EP',
    artist: 'Okto',
    year: 2026,
    formats: ['vinyl', 'digital'],
    seed: 22,
    kind: 'orbit',
  },
  {
    catalog: 'STR-021',
    title: 'Pressure',
    artist: 'North Atlas',
    year: 2025,
    formats: ['vinyl'],
    seed: 21,
    kind: 'bars',
  },
  {
    catalog: 'STR-020',
    title: 'Strike & Dip',
    artist: 'Selene Park',
    year: 2025,
    formats: ['digital'],
    seed: 20,
    kind: 'grid',
  },
  {
    catalog: 'STR-019',
    title: 'Erosion',
    artist: 'Basalt',
    year: 2025,
    formats: ['vinyl', 'digital'],
    seed: 19,
    kind: 'arcs',
  },
  {
    catalog: 'STR-018',
    title: 'Magma Chamber',
    artist: 'Static Garden',
    year: 2024,
    formats: ['vinyl'],
    seed: 18,
    kind: 'blocks',
  },
  {
    catalog: 'STR-017',
    title: 'Bedrock',
    artist: 'Velvet Hum',
    year: 2024,
    formats: ['digital'],
    seed: 17,
    kind: 'sphere',
  },
]

export const LATEST = {
  ...at(RELEASES, 0),
  price: 18,
  tracks: [
    { title: 'Sediment', length: 412 },
    { title: 'Slow Pressure', length: 388 },
    { title: 'Mineral', length: 451 },
    { title: 'Deep Time', length: 506 },
  ],
} as const

export const ARTISTS: { name: string; city: string }[] = [
  { name: 'Basalt', city: 'Berlin' },
  { name: 'Okto', city: 'Lisbon' },
  { name: 'Yuna Mori', city: 'Osaka' },
  { name: 'North Atlas', city: 'Oslo' },
  { name: 'Selene Park', city: 'Seoul' },
  { name: 'Static Garden', city: 'Paris' },
  { name: 'Velvet Hum', city: 'Tbilisi' },
]

export interface Event {
  date: string
  city: string
  venue: string
  artists: string
  soldOut?: boolean
}

export const EVENTS: Event[] = [
  {
    date: '2026-12-12',
    city: 'Berlin',
    venue: 'Halle 4',
    artists: 'Basalt, Okto',
  },
  {
    date: '2026-12-19',
    city: 'Paris',
    venue: 'La Cave',
    artists: 'Static Garden, Yuna Mori',
    soldOut: true,
  },
  {
    date: '2027-01-16',
    city: 'Tbilisi',
    venue: 'Depot',
    artists: 'Velvet Hum, North Atlas',
  },
  {
    date: '2027-02-06',
    city: 'Lisbon',
    venue: 'Armazém 9',
    artists: 'Strata showcase',
  },
]

export const FORMATS: { id: Format | 'all'; label: Message }[] = [
  { id: 'all', label: m.label_format_all },
  { id: 'vinyl', label: m.label_format_vinyl },
  { id: 'digital', label: m.label_format_digital },
]

export const formatLabel = (format: Format): string =>
  format === 'vinyl' ? m.label_format_vinyl() : m.label_format_digital()
