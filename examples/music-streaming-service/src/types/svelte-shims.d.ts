/**
 * Types of the Svelte components in `.astro` files, in place of those of
 * `@astrojs/svelte` (`paths` of `tsconfig.json`): the design system cannot
 * resolve that package, and the props of its components were not checked.
 */
import type { PropsWithClientDirectives as AstroProps } from 'astro-svelte-shims'

export type { GenericPropsWithClientDirectives } from 'astro-svelte-shims'

/**
 * One member of a union at a time: the original combines them all, which is too
 * complex for TypeScript when a component is a button or a link.
 */
export type PropsWithClientDirectives<T> = T extends unknown
  ? AstroProps<T>
  : never
