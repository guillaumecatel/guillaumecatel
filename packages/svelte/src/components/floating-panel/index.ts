import type { ComponentProps } from 'svelte'

import type Body from './Body.svelte'
import type CloseTrigger from './CloseTrigger.svelte'
import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type DragTrigger from './DragTrigger.svelte'
import type Header from './Header.svelte'
import type Positioner from './Positioner.svelte'
import type ResizeTrigger from './ResizeTrigger.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type StageTrigger from './StageTrigger.svelte'
import type Title from './Title.svelte'
import type Trigger from './Trigger.svelte'

export { useFloatingPanel } from '@ark-ui/svelte/floating-panel'

export { default as Body } from './Body.svelte'
export { default as CloseTrigger } from './CloseTrigger.svelte'
export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as DragTrigger } from './DragTrigger.svelte'
export { default as Header } from './Header.svelte'
export { default as Positioner } from './Positioner.svelte'
export { default as ResizeTrigger } from './ResizeTrigger.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as StageTrigger } from './StageTrigger.svelte'
export { default as Title } from './Title.svelte'
export { default as Trigger } from './Trigger.svelte'

export type BodyProps = ComponentProps<typeof Body>
export type CloseTriggerProps = ComponentProps<typeof CloseTrigger>
export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type DragTriggerProps = ComponentProps<typeof DragTrigger>
export type HeaderProps = ComponentProps<typeof Header>
export type PositionerProps = ComponentProps<typeof Positioner>
export type ResizeTriggerProps = ComponentProps<typeof ResizeTrigger>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type StageTriggerProps = ComponentProps<typeof StageTrigger>
export type TitleProps = ComponentProps<typeof Title>
export type TriggerProps = ComponentProps<typeof Trigger>
