import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export type { Breakpoint, Responsive } from '../../utils/responsive'
export { default as Root } from './Root.svelte'
export type { Size } from './size'

export type RootProps = ComponentProps<typeof Root>
