import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Indicator from './Indicator.svelte'
import type Item from './Item.svelte'
import type ItemContext from './ItemContext.svelte'
import type ItemControl from './ItemControl.svelte'
import type ItemHiddenInput from './ItemHiddenInput.svelte'
import type ItemText from './ItemText.svelte'
import type Label from './Label.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useSegmentGroup } from '@ark-ui/svelte/segment-group'

export { default as Context } from './Context.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as Item } from './Item.svelte'
export { default as ItemContext } from './ItemContext.svelte'
export { default as ItemControl } from './ItemControl.svelte'
export { default as ItemHiddenInput } from './ItemHiddenInput.svelte'
export { default as ItemText } from './ItemText.svelte'
export { default as Label } from './Label.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type ItemProps = ComponentProps<typeof Item>
export type ItemContextProps = ComponentProps<typeof ItemContext>
export type ItemControlProps = ComponentProps<typeof ItemControl>
export type ItemHiddenInputProps = ComponentProps<typeof ItemHiddenInput>
export type ItemTextProps = ComponentProps<typeof ItemText>
export type LabelProps = ComponentProps<typeof Label>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
