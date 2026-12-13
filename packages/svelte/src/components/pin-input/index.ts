import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type HiddenInput from './HiddenInput.svelte'
import type Input from './Input.svelte'
import type Label from './Label.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { usePinInput } from '@ark-ui/svelte/pin-input'

export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as HiddenInput } from './HiddenInput.svelte'
export { default as Input } from './Input.svelte'
export { default as Label } from './Label.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type HiddenInputProps = ComponentProps<typeof HiddenInput>
export type InputProps = ComponentProps<typeof Input>
export type LabelProps = ComponentProps<typeof Label>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
