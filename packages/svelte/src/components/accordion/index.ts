import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Item from './Item.svelte'
import type ItemContent from './ItemContent.svelte'
import type ItemContext from './ItemContext.svelte'
import type ItemIndicator from './ItemIndicator.svelte'
import type ItemTrigger from './ItemTrigger.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useAccordion } from '@ark-ui/svelte/accordion'

export { default as Context } from './Context.svelte'
export { default as Item } from './Item.svelte'
export { default as ItemContent } from './ItemContent.svelte'
export { default as ItemContext } from './ItemContext.svelte'
export { default as ItemIndicator } from './ItemIndicator.svelte'
export { default as ItemTrigger } from './ItemTrigger.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ItemProps = ComponentProps<typeof Item>
export type ItemContentProps = ComponentProps<typeof ItemContent>
export type ItemContextProps = ComponentProps<typeof ItemContext>
export type ItemIndicatorProps = ComponentProps<typeof ItemIndicator>
export type ItemTriggerProps = ComponentProps<typeof ItemTrigger>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
