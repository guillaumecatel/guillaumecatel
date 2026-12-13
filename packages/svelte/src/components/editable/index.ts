import type { ComponentProps } from 'svelte'

import type Area from './Area.svelte'
import type CancelTrigger from './CancelTrigger.svelte'
import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type EditTrigger from './EditTrigger.svelte'
import type Input from './Input.svelte'
import type Label from './Label.svelte'
import type Preview from './Preview.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type SubmitTrigger from './SubmitTrigger.svelte'

export { useEditable } from '@ark-ui/svelte/editable'

export { default as Area } from './Area.svelte'
export { default as CancelTrigger } from './CancelTrigger.svelte'
export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as EditTrigger } from './EditTrigger.svelte'
export { default as Input } from './Input.svelte'
export { default as Label } from './Label.svelte'
export { default as Preview } from './Preview.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as SubmitTrigger } from './SubmitTrigger.svelte'

export type AreaProps = ComponentProps<typeof Area>
export type CancelTriggerProps = ComponentProps<typeof CancelTrigger>
export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type EditTriggerProps = ComponentProps<typeof EditTrigger>
export type InputProps = ComponentProps<typeof Input>
export type LabelProps = ComponentProps<typeof Label>
export type PreviewProps = ComponentProps<typeof Preview>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type SubmitTriggerProps = ComponentProps<typeof SubmitTrigger>
