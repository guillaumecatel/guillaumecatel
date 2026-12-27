import type { ComponentProps } from 'svelte'

import type Actions from './Actions.svelte'
import type ActionTrigger from './ActionTrigger.svelte'
import type Arrow from './Arrow.svelte'
import type ArrowTip from './ArrowTip.svelte'
import type Backdrop from './Backdrop.svelte'
import type CloseTrigger from './CloseTrigger.svelte'
import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type Description from './Description.svelte'
import type Positioner from './Positioner.svelte'
import type ProgressText from './ProgressText.svelte'
import type Root from './Root.svelte'
import type Spotlight from './Spotlight.svelte'
import type Title from './Title.svelte'

export { useTour } from '@ark-ui/svelte/tour'

export { default as Actions } from './Actions.svelte'
export { default as ActionTrigger } from './ActionTrigger.svelte'
export { default as Arrow } from './Arrow.svelte'
export { default as ArrowTip } from './ArrowTip.svelte'
export { default as Backdrop } from './Backdrop.svelte'
export { default as CloseTrigger } from './CloseTrigger.svelte'
export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as Description } from './Description.svelte'
export { default as Positioner } from './Positioner.svelte'
export { default as ProgressText } from './ProgressText.svelte'
export { default as Root } from './Root.svelte'
export { default as Spotlight } from './Spotlight.svelte'
export { default as Title } from './Title.svelte'

export type ActionTriggerProps = ComponentProps<typeof ActionTrigger>
export type ActionsProps = ComponentProps<typeof Actions>
export type ArrowProps = ComponentProps<typeof Arrow>
export type ArrowTipProps = ComponentProps<typeof ArrowTip>
export type BackdropProps = ComponentProps<typeof Backdrop>
export type CloseTriggerProps = ComponentProps<typeof CloseTrigger>
export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type DescriptionProps = ComponentProps<typeof Description>
export type PositionerProps = ComponentProps<typeof Positioner>
export type ProgressTextProps = ComponentProps<typeof ProgressText>
export type RootProps = ComponentProps<typeof Root>
export type SpotlightProps = ComponentProps<typeof Spotlight>
export type TitleProps = ComponentProps<typeof Title>
