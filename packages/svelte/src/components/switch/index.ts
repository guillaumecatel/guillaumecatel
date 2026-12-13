import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type HiddenInput from './HiddenInput.svelte'
import type Label from './Label.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Thumb from './Thumb.svelte'

export { useSwitch } from '@ark-ui/svelte/switch'

export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as HiddenInput } from './HiddenInput.svelte'
export { default as Label } from './Label.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Thumb } from './Thumb.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type HiddenInputProps = ComponentProps<typeof HiddenInput>
export type LabelProps = ComponentProps<typeof Label>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type ThumbProps = ComponentProps<typeof Thumb>
