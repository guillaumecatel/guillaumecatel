import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type Indicator from './Indicator.svelte'
import type Input from './Input.svelte'
import type Label from './Label.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type VisibilityTrigger from './VisibilityTrigger.svelte'

export { usePasswordInput } from '@ark-ui/svelte/password-input'

export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as Input } from './Input.svelte'
export { default as Label } from './Label.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as VisibilityTrigger } from './VisibilityTrigger.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type InputProps = ComponentProps<typeof Input>
export type LabelProps = ComponentProps<typeof Label>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type VisibilityTriggerProps = ComponentProps<typeof VisibilityTrigger>
