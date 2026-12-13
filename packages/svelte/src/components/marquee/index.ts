import type { ComponentProps } from 'svelte'

import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Edge from './Edge.svelte'
import type Item from './Item.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Viewport from './Viewport.svelte'

export { useMarquee } from '@ark-ui/svelte/marquee'

export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Edge } from './Edge.svelte'
export { default as Item } from './Item.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Viewport } from './Viewport.svelte'

export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type EdgeProps = ComponentProps<typeof Edge>
export type ItemProps = ComponentProps<typeof Item>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type ViewportProps = ComponentProps<typeof Viewport>
