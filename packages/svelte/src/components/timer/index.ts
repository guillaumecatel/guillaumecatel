import type { ComponentProps } from 'svelte'

import type ActionTrigger from './ActionTrigger.svelte'
import type Area from './Area.svelte'
import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type Item from './Item.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Separator from './Separator.svelte'

export { useTimer } from '@ark-ui/svelte/timer'

export { default as ActionTrigger } from './ActionTrigger.svelte'
export { default as Area } from './Area.svelte'
export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as Item } from './Item.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Separator } from './Separator.svelte'

export type ActionTriggerProps = ComponentProps<typeof ActionTrigger>
export type AreaProps = ComponentProps<typeof Area>
export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type ItemProps = ComponentProps<typeof Item>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type SeparatorProps = ComponentProps<typeof Separator>
