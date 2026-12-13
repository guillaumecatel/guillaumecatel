/**
 * Content of the e-commerce example. Strand is a fictional coffee roaster;
 * every product below is made up.
 */
import { m } from '../../../translations/messages.js'
import type { ArtworkKind } from '../shared/Artwork.svelte'
import type { Message } from '../shared/format'

export const SHOP = {
  name: 'Strand',
  freeShipping: 40,
} as const

export type Category = 'coffee' | 'equipment' | 'merchandise'

export const CATEGORIES: { id: Category; label: Message }[] = [
  { id: 'coffee', label: m.shop_category_coffee },
  { id: 'equipment', label: m.shop_category_equipment },
  { id: 'merchandise', label: m.shop_category_merchandise },
]

export interface Product {
  id: string
  name: Message
  /** Origin, process or material. */
  detail: Message
  category: Category
  price: number
  seed: number
  kind: ArtworkKind
}

const coffee = (
  id: string,
  name: Message,
  detail: Message,
  price: number,
  seed: number,
): Product => ({
  id,
  name,
  detail,
  category: 'coffee',
  price,
  seed,
  kind: 'package',
})

export const PRODUCTS: Product[] = [
  coffee('house', m.shop_house_blend, m.shop_house_blend_notes, 18, 3),
  coffee('guji', m.shop_guji, m.shop_guji_notes, 24, 8),
  coffee('nyeri', m.shop_nyeri, m.shop_nyeri_notes, 26, 13),
  coffee('huila', m.shop_huila, m.shop_huila_notes, 21, 21),
  coffee('espresso', m.shop_espresso, m.shop_espresso_notes, 19, 34),
  coffee('decaf', m.shop_decaf, m.shop_decaf_notes, 20, 55),
  {
    id: 'dripper',
    name: m.shop_dripper,
    detail: m.shop_dripper_detail,
    category: 'equipment',
    price: 32,
    seed: 6,
    kind: 'sphere',
  },
  {
    id: 'server',
    name: m.shop_server,
    detail: m.shop_server_detail,
    category: 'equipment',
    price: 28,
    seed: 15,
    kind: 'orbit',
  },
  {
    id: 'grinder',
    name: m.shop_grinder,
    detail: m.shop_grinder_detail,
    category: 'equipment',
    price: 89,
    seed: 27,
    kind: 'bars',
  },
  {
    id: 'tote',
    name: m.shop_tote,
    detail: m.shop_tote_detail,
    category: 'merchandise',
    price: 22,
    seed: 9,
    kind: 'blocks',
  },
  {
    id: 'cup',
    name: m.shop_cup,
    detail: m.shop_cup_detail,
    category: 'merchandise',
    price: 16,
    seed: 40,
    kind: 'arcs',
  },
]

export const NAVIGATION = [
  { id: 'shop', label: m.shop_nav_shop },
  { id: 'journal', label: m.shop_nav_journal },
  { id: 'wholesale', label: m.shop_nav_wholesale },
] as const

export const PROMISES: { title: Message; text: Message }[] = [
  { title: m.shop_promise_roast, text: m.shop_promise_roast_text },
  { title: m.shop_promise_shipping, text: m.shop_promise_shipping_text },
  {
    title: m.shop_promise_subscription,
    text: m.shop_promise_subscription_text,
  },
]
