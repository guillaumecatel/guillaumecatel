import type { ComponentProps } from 'svelte'

import type ActionTrigger from './ActionTrigger.svelte'
import type CloseTrigger from './CloseTrigger.svelte'
import type Context from './Context.svelte'
import type Description from './Description.svelte'
import type Root from './Root.svelte'
import type Title from './Title.svelte'
import type Toaster from './Toaster.svelte'

export { createToaster } from '@ark-ui/svelte/toast'

export { default as ActionTrigger } from './ActionTrigger.svelte'
export { default as CloseTrigger } from './CloseTrigger.svelte'
export { default as Context } from './Context.svelte'
export { default as Description } from './Description.svelte'
export { default as Root } from './Root.svelte'
export { default as Title } from './Title.svelte'
export { default as Toaster } from './Toaster.svelte'

export type ActionTriggerProps = ComponentProps<typeof ActionTrigger>
export type CloseTriggerProps = ComponentProps<typeof CloseTrigger>
export type ContextProps = ComponentProps<typeof Context>
export type DescriptionProps = ComponentProps<typeof Description>
export type RootProps = ComponentProps<typeof Root>
export type TitleProps = ComponentProps<typeof Title>
export type ToasterProps = ComponentProps<typeof Toaster>
