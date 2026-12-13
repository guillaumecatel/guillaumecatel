import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type DownloadTrigger from './DownloadTrigger.svelte'
import type Frame from './Frame.svelte'
import type Overlay from './Overlay.svelte'
import type Pattern from './Pattern.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useQrCode } from '@ark-ui/svelte/qr-code'

export { default as Context } from './Context.svelte'
export { default as DownloadTrigger } from './DownloadTrigger.svelte'
export { default as Frame } from './Frame.svelte'
export { default as Overlay } from './Overlay.svelte'
export { default as Pattern } from './Pattern.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type DownloadTriggerProps = ComponentProps<typeof DownloadTrigger>
export type FrameProps = ComponentProps<typeof Frame>
export type OverlayProps = ComponentProps<typeof Overlay>
export type PatternProps = ComponentProps<typeof Pattern>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
