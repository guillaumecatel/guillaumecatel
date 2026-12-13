import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export type {
  Align,
  Breakpoint,
  Direction,
  Justify,
  LayoutElement,
  Responsive,
  Space,
} from '../../utils/layout'
export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
