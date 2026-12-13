import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Panel from './Panel.svelte'
import type ResizeTrigger from './ResizeTrigger.svelte'
import type ResizeTriggerIndicator from './ResizeTriggerIndicator.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useSplitter } from '@ark-ui/svelte/splitter'

export { default as Context } from './Context.svelte'
export { default as Panel } from './Panel.svelte'
export { default as ResizeTrigger } from './ResizeTrigger.svelte'
export { default as ResizeTriggerIndicator } from './ResizeTriggerIndicator.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type PanelProps = ComponentProps<typeof Panel>
export type ResizeTriggerProps = ComponentProps<typeof ResizeTrigger>
export type ResizeTriggerIndicatorProps = ComponentProps<
  typeof ResizeTriggerIndicator
>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
