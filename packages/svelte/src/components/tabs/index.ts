import type { ComponentProps } from 'svelte'

import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Indicator from './Indicator.svelte'
import type List from './List.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Trigger from './Trigger.svelte'

export { useTabs } from '@ark-ui/svelte/tabs'

export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as List } from './List.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Trigger } from './Trigger.svelte'

export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type ListProps = ComponentProps<typeof List>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type TriggerProps = ComponentProps<typeof Trigger>
