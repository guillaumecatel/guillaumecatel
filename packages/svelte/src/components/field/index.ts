import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type ErrorText from './ErrorText.svelte'
import type HelperText from './HelperText.svelte'
import type Input from './Input.svelte'
import type Item from './Item.svelte'
import type Label from './Label.svelte'
import type RequiredIndicator from './RequiredIndicator.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Select from './Select.svelte'
import type Textarea from './Textarea.svelte'

export { useField } from '@ark-ui/svelte/field'

export { default as Context } from './Context.svelte'
export { default as ErrorText } from './ErrorText.svelte'
export { default as HelperText } from './HelperText.svelte'
export { default as Input } from './Input.svelte'
export { default as Item } from './Item.svelte'
export { default as Label } from './Label.svelte'
export { default as RequiredIndicator } from './RequiredIndicator.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Select } from './Select.svelte'
export { default as Textarea } from './Textarea.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ErrorTextProps = ComponentProps<typeof ErrorText>
export type HelperTextProps = ComponentProps<typeof HelperText>
export type InputProps = ComponentProps<typeof Input>
export type ItemProps = ComponentProps<typeof Item>
export type LabelProps = ComponentProps<typeof Label>
export type RequiredIndicatorProps = ComponentProps<typeof RequiredIndicator>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type SelectProps = ComponentProps<typeof Select>
export type TextareaProps = ComponentProps<typeof Textarea>
