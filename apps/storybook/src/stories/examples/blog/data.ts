/**
 * Content of the blog example. Marginalia is a fictional journal; every
 * author and article below is made up.
 */
import { m } from '../../../translations/messages.js'
import type { ArtworkKind } from '../shared/Artwork.svelte'
import type { Message } from '../shared/format'

export const BLOG = { name: 'Marginalia' } as const

export type Category = 'essays' | 'notes' | 'interviews' | 'reviews'

export const CATEGORIES: { id: Category; label: Message }[] = [
  { id: 'essays', label: m.blog_category_essays },
  { id: 'notes', label: m.blog_category_notes },
  { id: 'interviews', label: m.blog_category_interviews },
  { id: 'reviews', label: m.blog_category_reviews },
]

export const categoryLabel = (id: Category): string =>
  CATEGORIES.find((category) => category.id === id)?.label() ?? id

export interface Post {
  id: string
  title: string
  excerpt: string
  author: string
  category: Category
  /** ISO date of publication. */
  date: string
  /** Reading time in minutes. */
  minutes: number
  seed: number
  kind: ArtworkKind
}

export const FEATURED: Post = {
  id: 'white-space',
  title: 'In praise of white space',
  excerpt:
    'Emptiness is not the absence of design but its most demanding material. Notes on margins, pauses and the courage to leave things out.',
  author: 'Clara Weiss',
  category: 'essays',
  date: '2026-11-28',
  minutes: 14,
  seed: 77,
  kind: 'grid',
}

export const POSTS: Post[] = [
  {
    id: 'slow-tools',
    title: 'Slow tools for fast times',
    excerpt: 'Why the best software still feels like a pencil.',
    author: 'Jonas Albers',
    category: 'essays',
    date: '2026-11-21',
    minutes: 9,
    seed: 5,
    kind: 'bars',
  },
  {
    id: 'interview-ines',
    title: 'Inès Duval on drawing letters by hand',
    excerpt:
      'A type designer on patience, ink and the myth of the perfect curve.',
    author: 'Clara Weiss',
    category: 'interviews',
    date: '2026-11-14',
    minutes: 18,
    seed: 19,
    kind: 'arcs',
  },
  {
    id: 'grid-notes',
    title: 'Twelve columns, one idea',
    excerpt: 'A short note on grids that disappear once they work.',
    author: 'Marc Ollier',
    category: 'notes',
    date: '2026-11-09',
    minutes: 4,
    seed: 23,
    kind: 'grid',
  },
  {
    id: 'review-archive',
    title: 'Review: The Archive of Small Things',
    excerpt: 'A catalogue that reads like a novel, and looks like a museum.',
    author: 'Sana Rahimi',
    category: 'reviews',
    date: '2026-11-02',
    minutes: 7,
    seed: 37,
    kind: 'blocks',
  },
  {
    id: 'monochrome',
    title: 'The discipline of monochrome',
    excerpt: 'What remains when colour is no longer allowed to carry meaning.',
    author: 'Jonas Albers',
    category: 'essays',
    date: '2026-10-26',
    minutes: 11,
    seed: 41,
    kind: 'sphere',
  },
  {
    id: 'margins',
    title: 'Notes from the margins',
    excerpt: 'On footnotes, asides and the pleasure of the second reading.',
    author: 'Marc Ollier',
    category: 'notes',
    date: '2026-10-19',
    minutes: 3,
    seed: 47,
    kind: 'waves',
  },
  {
    id: 'interview-studio',
    title: 'A studio of two, for twenty years',
    excerpt: 'Ana and Pieter on staying small on purpose.',
    author: 'Sana Rahimi',
    category: 'interviews',
    date: '2026-10-12',
    minutes: 16,
    seed: 53,
    kind: 'orbit',
  },
  {
    id: 'review-chairs',
    title: 'Review: Chairs, a quiet history',
    excerpt: 'An exhibition that asks you to sit down and look again.',
    author: 'Clara Weiss',
    category: 'reviews',
    date: '2026-10-05',
    minutes: 6,
    seed: 59,
    kind: 'bars',
  },
  {
    id: 'index',
    title: 'The index as a reading tool',
    excerpt: 'Back-of-the-book indexes and what they teach about navigation.',
    author: 'Jonas Albers',
    category: 'essays',
    date: '2026-09-28',
    minutes: 10,
    seed: 67,
    kind: 'blocks',
  },
  {
    id: 'pencils',
    title: 'Three pencils',
    excerpt: 'A note on the tools on my desk, and the ones I gave away.',
    author: 'Marc Ollier',
    category: 'notes',
    date: '2026-09-21',
    minutes: 2,
    seed: 71,
    kind: 'arcs',
  },
]

/** Most read articles, in order. */
export const MOST_READ: string[] = [
  'monochrome',
  'interview-ines',
  'slow-tools',
  'index',
  'margins',
]
