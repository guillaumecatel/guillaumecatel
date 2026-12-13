import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export type { Breakpoint } from '../../utils/responsive'
export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
