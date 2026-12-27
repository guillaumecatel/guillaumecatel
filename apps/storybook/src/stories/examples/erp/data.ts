/** Fake, deterministic data of the ERP example. */

import ChartColumnIcon from '@lucide/svelte/icons/chart-column'
import FileTextIcon from '@lucide/svelte/icons/file-text'
import HouseIcon from '@lucide/svelte/icons/house'
import PackageIcon from '@lucide/svelte/icons/package'
import SettingsIcon from '@lucide/svelte/icons/settings'
import ShoppingCartIcon from '@lucide/svelte/icons/shopping-cart'
import UsersIcon from '@lucide/svelte/icons/users'

import { m } from '../../../translations/messages.js'
import { getLocale } from '../../../translations/runtime.js'

export type OrderStatus =
  'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface Order {
  id: string
  customer: string
  date: string
  warehouse: string
  status: OrderStatus
  total: number
}

/** An option whose label is a message, read in the current locale. */
export interface Option<T extends string = string> {
  value: T
  label: () => string
}

export const STATUSES: Option<OrderStatus>[] = [
  { value: 'pending', label: m.erp_status_pending },
  { value: 'processing', label: m.erp_status_processing },
  { value: 'shipped', label: m.erp_status_shipped },
  { value: 'delivered', label: m.erp_status_delivered },
  { value: 'cancelled', label: m.erp_status_cancelled },
]

/** Badge tone of each status. */
export const STATUS_TONE = {
  pending: 'warning',
  processing: 'info',
  shipped: 'neutral',
  delivered: 'success',
  cancelled: 'danger',
} as const

export const WAREHOUSES: Option[] = [
  { value: 'lyon', label: m.erp_warehouse_lyon },
  { value: 'lille', label: m.erp_warehouse_lille },
  { value: 'nantes', label: m.erp_warehouse_nantes },
]

const CUSTOMERS = [
  'Atelier Durand',
  'Boulangerie Martin',
  'Café des Arts',
  'Garage Lefèvre',
  'Hôtel Bellevue',
  'Imprimerie Morel',
  'Librairie Petit',
  'Menuiserie Roux',
  'Pharmacie Girard',
  'Studio Bonnet',
]

/** Cycles through a non-empty list. */
const pick = <T>(list: readonly T[], index: number): T =>
  list[index % list.length] as T

export const ORDERS: Order[] = Array.from({ length: 26 }, (_, i) => {
  const day = 28 - (i % 28)
  return {
    id: `SO-${String(1042 - i).padStart(5, '0')}`,
    customer: pick(CUSTOMERS, i * 7),
    date: `2026-11-${String(day).padStart(2, '0')}`,
    warehouse: pick(WAREHOUSES, i).value,
    status: pick(STATUSES, i * 3).value,
    total: Math.round(((i * 7919) % 4800) + 120) + (i % 4) * 0.25,
  }
})

export const NAVIGATION = [
  { id: 'dashboard', label: m.erp_nav_dashboard, icon: HouseIcon },
  { id: 'orders', label: m.erp_nav_orders, icon: ShoppingCartIcon },
  { id: 'inventory', label: m.erp_nav_inventory, icon: PackageIcon },
  { id: 'customers', label: m.erp_nav_customers, icon: UsersIcon },
  { id: 'invoices', label: m.erp_nav_invoices, icon: FileTextIcon },
  { id: 'reports', label: m.erp_nav_reports, icon: ChartColumnIcon },
  { id: 'settings', label: m.erp_nav_settings, icon: SettingsIcon },
] as const

export type PageId = (typeof NAVIGATION)[number]['id']

/**
 * Locale of the formats: the message locale, British formats in English. It is
 * a `string`, since a project may leave English out.
 */
const formatLocale = () => {
  const locale: string = getLocale()

  return locale === 'en' ? 'en-GB' : locale
}

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat(formatLocale(), {
    style: 'currency',
    currency: 'EUR',
  }).format(value)

export const formatShortDate = (date: Date) =>
  new Intl.DateTimeFormat(formatLocale(), {
    day: '2-digit',
    month: 'short',
  }).format(date)
