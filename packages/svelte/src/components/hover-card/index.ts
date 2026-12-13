import type { ComponentProps } from 'svelte'

import type Arrow from './Arrow.svelte'
import type ArrowTip from './ArrowTip.svelte'
import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Positioner from './Positioner.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Trigger from './Trigger.svelte'

export { useHoverCard } from '@ark-ui/svelte/hover-card'

export { default as Arrow } from './Arrow.svelte'
export { default as ArrowTip } from './ArrowTip.svelte'
export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Positioner } from './Positioner.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Trigger } from './Trigger.svelte'

export type ArrowProps = ComponentProps<typeof Arrow>
export type ArrowTipProps = ComponentProps<typeof ArrowTip>
export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type PositionerProps = ComponentProps<typeof Positioner>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type TriggerProps = ComponentProps<typeof Trigger>
