import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export type { Size } from '@guillaumecatel/recipes/lib/heading'
export type {
  Breakpoint,
  Responsive,
} from '@guillaumecatel/recipes/lib/responsive'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
