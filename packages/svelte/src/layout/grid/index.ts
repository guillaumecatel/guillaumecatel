import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export type {
  Breakpoint,
  Columns,
  LayoutElement,
  Responsive,
  Space,
} from '../../utils/layout'
export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
