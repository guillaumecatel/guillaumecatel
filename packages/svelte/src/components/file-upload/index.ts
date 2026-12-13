import type { ComponentProps } from 'svelte'

import type ClearTrigger from './ClearTrigger.svelte'
import type Context from './Context.svelte'
import type Dropzone from './Dropzone.svelte'
import type HiddenInput from './HiddenInput.svelte'
import type Item from './Item.svelte'
import type ItemDeleteTrigger from './ItemDeleteTrigger.svelte'
import type ItemGroup from './ItemGroup.svelte'
import type ItemName from './ItemName.svelte'
import type ItemPreview from './ItemPreview.svelte'
import type ItemPreviewImage from './ItemPreviewImage.svelte'
import type ItemSizeText from './ItemSizeText.svelte'
import type Label from './Label.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Trigger from './Trigger.svelte'

export { useFileUpload } from '@ark-ui/svelte/file-upload'

export { default as ClearTrigger } from './ClearTrigger.svelte'
export { default as Context } from './Context.svelte'
export { default as Dropzone } from './Dropzone.svelte'
export { default as HiddenInput } from './HiddenInput.svelte'
export { default as Item } from './Item.svelte'
export { default as ItemDeleteTrigger } from './ItemDeleteTrigger.svelte'
export { default as ItemGroup } from './ItemGroup.svelte'
export { default as ItemName } from './ItemName.svelte'
export { default as ItemPreview } from './ItemPreview.svelte'
export { default as ItemPreviewImage } from './ItemPreviewImage.svelte'
export { default as ItemSizeText } from './ItemSizeText.svelte'
export { default as Label } from './Label.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Trigger } from './Trigger.svelte'

export type ClearTriggerProps = ComponentProps<typeof ClearTrigger>
export type ContextProps = ComponentProps<typeof Context>
export type DropzoneProps = ComponentProps<typeof Dropzone>
export type HiddenInputProps = ComponentProps<typeof HiddenInput>
export type ItemProps = ComponentProps<typeof Item>
export type ItemDeleteTriggerProps = ComponentProps<typeof ItemDeleteTrigger>
export type ItemGroupProps = ComponentProps<typeof ItemGroup>
export type ItemNameProps = ComponentProps<typeof ItemName>
export type ItemPreviewProps = ComponentProps<typeof ItemPreview>
export type ItemPreviewImageProps = ComponentProps<typeof ItemPreviewImage>
export type ItemSizeTextProps = ComponentProps<typeof ItemSizeText>
export type LabelProps = ComponentProps<typeof Label>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type TriggerProps = ComponentProps<typeof Trigger>
