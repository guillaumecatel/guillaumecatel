import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Ellipsis from './Ellipsis.svelte'
import type FirstTrigger from './FirstTrigger.svelte'
import type Item from './Item.svelte'
import type LastTrigger from './LastTrigger.svelte'
import type NextTrigger from './NextTrigger.svelte'
import type PrevTrigger from './PrevTrigger.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { usePagination } from '@ark-ui/svelte/pagination'

export { default as Context } from './Context.svelte'
export { default as Ellipsis } from './Ellipsis.svelte'
export { default as FirstTrigger } from './FirstTrigger.svelte'
export { default as Item } from './Item.svelte'
export { default as LastTrigger } from './LastTrigger.svelte'
export { default as NextTrigger } from './NextTrigger.svelte'
export { default as PrevTrigger } from './PrevTrigger.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type EllipsisProps = ComponentProps<typeof Ellipsis>
export type FirstTriggerProps = ComponentProps<typeof FirstTrigger>
export type ItemProps = ComponentProps<typeof Item>
export type LastTriggerProps = ComponentProps<typeof LastTrigger>
export type NextTriggerProps = ComponentProps<typeof NextTrigger>
export type PrevTriggerProps = ComponentProps<typeof PrevTrigger>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
