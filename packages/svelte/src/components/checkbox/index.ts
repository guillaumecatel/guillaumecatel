import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type Group from './Group.svelte'
import type GroupProvider from './GroupProvider.svelte'
import type HiddenInput from './HiddenInput.svelte'
import type Indicator from './Indicator.svelte'
import type Label from './Label.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useCheckbox, useCheckboxGroup } from '@ark-ui/svelte/checkbox'

export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as Group } from './Group.svelte'
export { default as GroupProvider } from './GroupProvider.svelte'
export { default as HiddenInput } from './HiddenInput.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as Label } from './Label.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type GroupProps = ComponentProps<typeof Group>
export type GroupProviderProps = ComponentProps<typeof GroupProvider>
export type HiddenInputProps = ComponentProps<typeof HiddenInput>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type LabelProps = ComponentProps<typeof Label>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
