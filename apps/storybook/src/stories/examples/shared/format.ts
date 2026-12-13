/**
 * Formatting helpers shared by the examples. Numbers, prices and dates follow
 * the toolbar locale.
 */
import { getLocale } from '../../../translations/runtime.js'

/** A message, read in the current locale when called. */
export type Message = () => string

/** Item of a list that is known to exist (indexes come from the list itself). */
export const at = <T>(list: readonly T[], index: number): T => {
  const item = list[index]
  if (item === undefined) throw new RangeError(`No item at index ${index}`)
  return item
}

/** Index number padded with zeros: `pad(7)` → `007`. */
export const pad = (value: number, width = 3): string =>
  String(value).padStart(width, '0')

/** Price in the current locale: `€18`, `18 €`… */
export const price = (amount: number, currency = 'EUR'): string =>
  new Intl.NumberFormat(getLocale(), {
    style: 'currency',
    currency,
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount)

/** Compact number: `12.4K`, `1.2M`. */
export const compact = (value: number): string =>
  new Intl.NumberFormat(getLocale(), { notation: 'compact' }).format(value)

/** Number with the locale's grouping: `1,204,331`. */
export const number = (value: number): string =>
  new Intl.NumberFormat(getLocale()).format(value)

/** Duration as `m:ss` (or `h:mm:ss`). */
export const duration = (seconds: number): string => {
  const total = Math.max(0, Math.round(seconds))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const rest = String(total % 60).padStart(2, '0')
  return hours
    ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}`
    : `${minutes}:${rest}`
}

/** Date in the current locale, from an ISO date (`2027-07-16`). */
export const date = (
  iso: string,
  options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' },
): string =>
  new Intl.DateTimeFormat(getLocale(), { timeZone: 'UTC', ...options }).format(
    new Date(`${iso}T00:00:00Z`),
  )

/** Relative time in the current locale: `3 days ago`, `il y a 3 jours`. */
export const ago = (days: number): string => {
  const format = new Intl.RelativeTimeFormat(getLocale(), { numeric: 'auto' })
  if (days >= 365) return format.format(-Math.floor(days / 365), 'year')
  if (days >= 30) return format.format(-Math.floor(days / 30), 'month')
  if (days >= 7) return format.format(-Math.floor(days / 7), 'week')
  return format.format(-days, 'day')
}
