import type { ComponentProps } from 'svelte'

import type Anchor from './Anchor.svelte'
import type Arrow from './Arrow.svelte'
import type ArrowTip from './ArrowTip.svelte'
import type CloseTrigger from './CloseTrigger.svelte'
import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Description from './Description.svelte'
import type Indicator from './Indicator.svelte'
import type Positioner from './Positioner.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Title from './Title.svelte'
import type Trigger from './Trigger.svelte'

export { usePopover } from '@ark-ui/svelte/popover'

export { default as Anchor } from './Anchor.svelte'
export { default as Arrow } from './Arrow.svelte'
export { default as ArrowTip } from './ArrowTip.svelte'
export { default as CloseTrigger } from './CloseTrigger.svelte'
export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Description } from './Description.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as Positioner } from './Positioner.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Title } from './Title.svelte'
export { default as Trigger } from './Trigger.svelte'

export type AnchorProps = ComponentProps<typeof Anchor>
export type ArrowProps = ComponentProps<typeof Arrow>
export type ArrowTipProps = ComponentProps<typeof ArrowTip>
export type CloseTriggerProps = ComponentProps<typeof CloseTrigger>
export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type DescriptionProps = ComponentProps<typeof Description>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type PositionerProps = ComponentProps<typeof Positioner>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type TitleProps = ComponentProps<typeof Title>
export type TriggerProps = ComponentProps<typeof Trigger>
