import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type DecrementTrigger from './DecrementTrigger.svelte'
import type IncrementTrigger from './IncrementTrigger.svelte'
import type Input from './Input.svelte'
import type Label from './Label.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Scrubber from './Scrubber.svelte'
import type ValueText from './ValueText.svelte'

export { useNumberInput } from '@ark-ui/svelte/number-input'

export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as DecrementTrigger } from './DecrementTrigger.svelte'
export { default as IncrementTrigger } from './IncrementTrigger.svelte'
export { default as Input } from './Input.svelte'
export { default as Label } from './Label.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Scrubber } from './Scrubber.svelte'
export { default as ValueText } from './ValueText.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type DecrementTriggerProps = ComponentProps<typeof DecrementTrigger>
export type IncrementTriggerProps = ComponentProps<typeof IncrementTrigger>
export type InputProps = ComponentProps<typeof Input>
export type LabelProps = ComponentProps<typeof Label>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type ScrubberProps = ComponentProps<typeof Scrubber>
export type ValueTextProps = ComponentProps<typeof ValueText>
