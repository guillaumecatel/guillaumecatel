import type { ComponentProps } from 'svelte'

import type Indicator from './Indicator.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useSwap } from '@ark-ui/svelte/swap'

export { default as Indicator } from './Indicator.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type IndicatorProps = ComponentProps<typeof Indicator>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
