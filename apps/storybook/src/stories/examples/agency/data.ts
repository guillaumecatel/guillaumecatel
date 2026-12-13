/**
 * Content of the design agency example. Forme is a fictional studio; every
 * client and project below is made up.
 */
import { m } from '../../../translations/messages.js'
import type { ArtworkKind } from '../shared/Artwork.svelte'
import type { Message } from '../shared/format'

export const STUDIO = {
  name: 'Forme',
  email: 'hello@forme.example',
  coordinates: '48.8566° N, 2.3522° E',
} as const

export type Discipline = 'identity' | 'digital' | 'editorial' | 'motion'

export const DISCIPLINES: { id: Discipline; label: Message }[] = [
  { id: 'identity', label: m.agency_discipline_identity },
  { id: 'digital', label: m.agency_discipline_digital },
  { id: 'editorial', label: m.agency_discipline_editorial },
  { id: 'motion', label: m.agency_discipline_motion },
]

export const disciplineLabel = (id: Discipline): string =>
  DISCIPLINES.find((discipline) => discipline.id === id)?.label() ?? id

export interface Project {
  name: string
  discipline: Discipline
  sector: Message
  year: number
  seed: number
  kind: ArtworkKind
  /** Shown in the selected work grid, not only in the index. */
  selected?: boolean
}

export const PROJECTS: Project[] = [
  {
    name: 'Halden',
    discipline: 'identity',
    sector: m.agency_sector_technology,
    year: 2026,
    seed: 4,
    kind: 'arcs',
    selected: true,
  },
  {
    name: 'Lumen Biennial',
    discipline: 'digital',
    sector: m.agency_sector_culture,
    year: 2026,
    seed: 9,
    kind: 'orbit',
    selected: true,
  },
  {
    name: 'Nord Ceramics',
    discipline: 'identity',
    sector: m.agency_sector_craft,
    year: 2025,
    seed: 14,
    kind: 'sphere',
    selected: true,
  },
  {
    name: 'Kite Editions',
    discipline: 'editorial',
    sector: m.agency_sector_publishing,
    year: 2025,
    seed: 2,
    kind: 'bars',
    selected: true,
  },
  {
    name: 'Hotel Mirande',
    discipline: 'digital',
    sector: m.agency_sector_hospitality,
    year: 2025,
    seed: 30,
    kind: 'blocks',
    selected: true,
  },
  {
    name: 'Okto Records',
    discipline: 'motion',
    sector: m.agency_sector_music,
    year: 2024,
    seed: 6,
    kind: 'waves',
    selected: true,
  },
  {
    name: 'Atlas Mobility',
    discipline: 'digital',
    sector: m.agency_sector_mobility,
    year: 2024,
    seed: 17,
    kind: 'grid',
  },
  {
    name: 'Maison Arlo',
    discipline: 'identity',
    sector: m.agency_sector_fashion,
    year: 2024,
    seed: 23,
    kind: 'arcs',
  },
  {
    name: 'Verso Notes',
    discipline: 'editorial',
    sector: m.agency_sector_publishing,
    year: 2023,
    seed: 41,
    kind: 'bars',
  },
  {
    name: 'Plain Type',
    discipline: 'motion',
    sector: m.agency_sector_technology,
    year: 2023,
    seed: 12,
    kind: 'orbit',
  },
]

export const SERVICES: { title: Message; description: Message }[] = [
  {
    title: m.agency_service_strategy,
    description: m.agency_service_strategy_text,
  },
  {
    title: m.agency_service_identity,
    description: m.agency_service_identity_text,
  },
  {
    title: m.agency_service_digital,
    description: m.agency_service_digital_text,
  },
  {
    title: m.agency_service_motion,
    description: m.agency_service_motion_text,
  },
]

/** Awards and features, with the number of times. */
export const RECOGNITION: [Message, number][] = [
  [m.agency_award_site, 12],
  [m.agency_award_honors, 9],
  [m.agency_award_type, 3],
  [m.agency_award_shortlist, 2],
]

export const SOCIALS = ['Instagram', 'LinkedIn', 'Are.na'] as const
