import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Grid from './Grid.svelte'
import type Handle from './Handle.svelte'
import type Image from './Image.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Selection from './Selection.svelte'
import type Viewport from './Viewport.svelte'

export { useImageCropper } from '@ark-ui/svelte/image-cropper'

export { default as Context } from './Context.svelte'
export { default as Grid } from './Grid.svelte'
export { default as Handle } from './Handle.svelte'
export { default as Image } from './Image.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Selection } from './Selection.svelte'
export { default as Viewport } from './Viewport.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type GridProps = ComponentProps<typeof Grid>
export type HandleProps = ComponentProps<typeof Handle>
export type ImageProps = ComponentProps<typeof Image>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type SelectionProps = ComponentProps<typeof Selection>
export type ViewportProps = ComponentProps<typeof Viewport>
