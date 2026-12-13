import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Item from './Item.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useToggleGroup } from '@ark-ui/svelte/toggle-group'

export { default as Context } from './Context.svelte'
export { default as Item } from './Item.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ItemProps = ComponentProps<typeof Item>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
