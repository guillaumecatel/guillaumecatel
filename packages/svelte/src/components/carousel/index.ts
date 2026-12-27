import type { ComponentProps } from 'svelte'

import type AutoplayIndicator from './AutoplayIndicator.svelte'
import type AutoplayTrigger from './AutoplayTrigger.svelte'
import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type Indicator from './Indicator.svelte'
import type IndicatorGroup from './IndicatorGroup.svelte'
import type Item from './Item.svelte'
import type ItemGroup from './ItemGroup.svelte'
import type NextTrigger from './NextTrigger.svelte'
import type PrevTrigger from './PrevTrigger.svelte'
import type ProgressText from './ProgressText.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useCarousel } from '@ark-ui/svelte/carousel'

export { default as AutoplayIndicator } from './AutoplayIndicator.svelte'
export { default as AutoplayTrigger } from './AutoplayTrigger.svelte'
export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as IndicatorGroup } from './IndicatorGroup.svelte'
export { default as Item } from './Item.svelte'
export { default as ItemGroup } from './ItemGroup.svelte'
export { default as NextTrigger } from './NextTrigger.svelte'
export { default as PrevTrigger } from './PrevTrigger.svelte'
export { default as ProgressText } from './ProgressText.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type AutoplayIndicatorProps = ComponentProps<typeof AutoplayIndicator>
export type AutoplayTriggerProps = ComponentProps<typeof AutoplayTrigger>
export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type IndicatorGroupProps = ComponentProps<typeof IndicatorGroup>
export type ItemProps = ComponentProps<typeof Item>
export type ItemGroupProps = ComponentProps<typeof ItemGroup>
export type NextTriggerProps = ComponentProps<typeof NextTrigger>
export type PrevTriggerProps = ComponentProps<typeof PrevTrigger>
export type ProgressTextProps = ComponentProps<typeof ProgressText>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
