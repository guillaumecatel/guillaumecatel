import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Indicator from './Indicator.svelte'
import type Root from './Root.svelte'

export { useToggle } from '@ark-ui/svelte/toggle'

export { default as Context } from './Context.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as Root } from './Root.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type RootProps = ComponentProps<typeof Root>
