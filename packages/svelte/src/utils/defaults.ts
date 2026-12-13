import type { Responsive } from './responsive'

/** A responsive value with a base value: `fallback` fills a missing base. */
export function withBase<T extends string | number>(
  value: Responsive<T> | undefined,
  fallback: T,
): Responsive<T> {
  if (value === undefined) return fallback
  if (typeof value !== 'object') return value
  return { base: fallback, ...value }
}
