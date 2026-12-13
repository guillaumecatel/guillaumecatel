import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type DraggingIndicator from './DraggingIndicator.svelte'
import type HiddenInput from './HiddenInput.svelte'
import type Label from './Label.svelte'
import type Marker from './Marker.svelte'
import type MarkerGroup from './MarkerGroup.svelte'
import type Range from './Range.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Thumb from './Thumb.svelte'
import type Track from './Track.svelte'
import type ValueText from './ValueText.svelte'

export { useSlider } from '@ark-ui/svelte/slider'

export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as DraggingIndicator } from './DraggingIndicator.svelte'
export { default as HiddenInput } from './HiddenInput.svelte'
export { default as Label } from './Label.svelte'
export { default as Marker } from './Marker.svelte'
export { default as MarkerGroup } from './MarkerGroup.svelte'
export { default as Range } from './Range.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Thumb } from './Thumb.svelte'
export { default as Track } from './Track.svelte'
export { default as ValueText } from './ValueText.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type DraggingIndicatorProps = ComponentProps<typeof DraggingIndicator>
export type HiddenInputProps = ComponentProps<typeof HiddenInput>
export type LabelProps = ComponentProps<typeof Label>
export type MarkerProps = ComponentProps<typeof Marker>
export type MarkerGroupProps = ComponentProps<typeof MarkerGroup>
export type RangeProps = ComponentProps<typeof Range>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type ThumbProps = ComponentProps<typeof Thumb>
export type TrackProps = ComponentProps<typeof Track>
export type ValueTextProps = ComponentProps<typeof ValueText>
