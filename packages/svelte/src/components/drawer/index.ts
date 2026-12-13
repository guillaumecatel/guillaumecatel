import type { ComponentProps } from 'svelte'

import type Backdrop from './Backdrop.svelte'
import type CloseTrigger from './CloseTrigger.svelte'
import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Description from './Description.svelte'
import type Grabber from './Grabber.svelte'
import type GrabberIndicator from './GrabberIndicator.svelte'
import type Indent from './Indent.svelte'
import type IndentBackground from './IndentBackground.svelte'
import type Positioner from './Positioner.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Stack from './Stack.svelte'
import type SwipeArea from './SwipeArea.svelte'
import type Title from './Title.svelte'
import type Trigger from './Trigger.svelte'

export { useDrawer } from '@ark-ui/svelte/drawer'

export { default as Backdrop } from './Backdrop.svelte'
export { default as CloseTrigger } from './CloseTrigger.svelte'
export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Description } from './Description.svelte'
export { default as Grabber } from './Grabber.svelte'
export { default as GrabberIndicator } from './GrabberIndicator.svelte'
export { default as Indent } from './Indent.svelte'
export { default as IndentBackground } from './IndentBackground.svelte'
export { default as Positioner } from './Positioner.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Stack } from './Stack.svelte'
export { default as SwipeArea } from './SwipeArea.svelte'
export { default as Title } from './Title.svelte'
export { default as Trigger } from './Trigger.svelte'

export type BackdropProps = ComponentProps<typeof Backdrop>
export type CloseTriggerProps = ComponentProps<typeof CloseTrigger>
export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type DescriptionProps = ComponentProps<typeof Description>
export type GrabberProps = ComponentProps<typeof Grabber>
export type GrabberIndicatorProps = ComponentProps<typeof GrabberIndicator>
export type IndentProps = ComponentProps<typeof Indent>
export type IndentBackgroundProps = ComponentProps<typeof IndentBackground>
export type PositionerProps = ComponentProps<typeof Positioner>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type StackProps = ComponentProps<typeof Stack>
export type SwipeAreaProps = ComponentProps<typeof SwipeArea>
export type TitleProps = ComponentProps<typeof Title>
export type TriggerProps = ComponentProps<typeof Trigger>
