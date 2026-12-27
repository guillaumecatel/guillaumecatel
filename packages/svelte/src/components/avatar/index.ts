import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Fallback from './Fallback.svelte'
import type Image from './Image.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useAvatar } from '@ark-ui/svelte/avatar'

export { default as Context } from './Context.svelte'
export { default as Fallback } from './Fallback.svelte'
export { default as Image } from './Image.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type FallbackProps = ComponentProps<typeof Fallback>
export type ImageProps = ComponentProps<typeof Image>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
