import type { ComponentProps } from 'svelte'

import type ClearTrigger from './ClearTrigger.svelte'
import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type HiddenInput from './HiddenInput.svelte'
import type Input from './Input.svelte'
import type Item from './Item.svelte'
import type ItemContext from './ItemContext.svelte'
import type ItemDeleteTrigger from './ItemDeleteTrigger.svelte'
import type ItemInput from './ItemInput.svelte'
import type ItemPreview from './ItemPreview.svelte'
import type ItemText from './ItemText.svelte'
import type Label from './Label.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useTagsInput } from '@ark-ui/svelte/tags-input'

export { default as ClearTrigger } from './ClearTrigger.svelte'
export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as HiddenInput } from './HiddenInput.svelte'
export { default as Input } from './Input.svelte'
export { default as Item } from './Item.svelte'
export { default as ItemContext } from './ItemContext.svelte'
export { default as ItemDeleteTrigger } from './ItemDeleteTrigger.svelte'
export { default as ItemInput } from './ItemInput.svelte'
export { default as ItemPreview } from './ItemPreview.svelte'
export { default as ItemText } from './ItemText.svelte'
export { default as Label } from './Label.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ClearTriggerProps = ComponentProps<typeof ClearTrigger>
export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type HiddenInputProps = ComponentProps<typeof HiddenInput>
export type InputProps = ComponentProps<typeof Input>
export type ItemProps = ComponentProps<typeof Item>
export type ItemContextProps = ComponentProps<typeof ItemContext>
export type ItemDeleteTriggerProps = ComponentProps<typeof ItemDeleteTrigger>
export type ItemInputProps = ComponentProps<typeof ItemInput>
export type ItemPreviewProps = ComponentProps<typeof ItemPreview>
export type ItemTextProps = ComponentProps<typeof ItemText>
export type LabelProps = ComponentProps<typeof Label>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
