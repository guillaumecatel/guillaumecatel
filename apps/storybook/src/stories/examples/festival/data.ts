/**
 * Content of the music festival example. Dérive is a fictional festival;
 * every artist below is made up.
 */
import { m } from '../../../translations/messages.js'
import type { Message } from '../shared/format'

export const FESTIVAL = {
  name: 'Dérive',
  edition: '27',
  start: '2027-07-16',
  end: '2027-07-18',
} as const

export interface Day {
  id: string
  date: string
  label: Message
  /** Headliners first, then the rest of the bill. */
  headliners: string[]
  artists: string[]
}

export const DAYS: Day[] = [
  {
    id: 'friday',
    date: '2027-07-16',
    label: m.festival_friday,
    headliners: ['Mira Aalto', 'The Quiet Hours'],
    artists: [
      'Oren Vale',
      'Sundial',
      'Kaze',
      'Lux Ensemble',
      'Ines Kaur',
      'Paper Moons',
      'Halvard',
      'Nadia Sol',
    ],
  },
  {
    id: 'saturday',
    date: '2027-07-17',
    label: m.festival_saturday,
    headliners: ['Basalt', 'Yuna Mori'],
    artists: [
      'Field Choir',
      'Tidewater',
      'Amaru',
      'North Atlas',
      'Coastline',
      'Léonie B.',
      'Static Garden',
    ],
  },
  {
    id: 'sunday',
    date: '2027-07-18',
    label: m.festival_sunday,
    headliners: ['Okto', 'Selene Park'],
    artists: [
      'Driftwood',
      'Mono Lake',
      'Ravi Anand',
      'Glass Orchard',
      'Hiroshi Tanaka',
      'Velvet Hum',
    ],
  },
]

export interface Pass {
  id: string
  name: Message
  description: Message
  price: number
}

export const PASSES: Pass[] = [
  {
    id: 'day',
    name: m.festival_pass_day,
    description: m.festival_pass_day_text,
    price: 79,
  },
  {
    id: 'weekend',
    name: m.festival_pass_weekend,
    description: m.festival_pass_weekend_text,
    price: 189,
  },
  {
    id: 'camping',
    name: m.festival_pass_camping,
    description: m.festival_pass_camping_text,
    price: 249,
  },
]

export const FAQ: { id: string; question: Message; answer: Message }[] = [
  {
    id: 'getting-there',
    question: m.festival_faq_travel,
    answer: m.festival_faq_travel_answer,
  },
  {
    id: 'age',
    question: m.festival_faq_age,
    answer: m.festival_faq_age_answer,
  },
  {
    id: 'refund',
    question: m.festival_faq_refund,
    answer: m.festival_faq_refund_answer,
  },
]
