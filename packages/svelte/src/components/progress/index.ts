import type { ComponentProps } from 'svelte'

import type Circle from './Circle.svelte'
import type CircleRange from './CircleRange.svelte'
import type CircleTrack from './CircleTrack.svelte'
import type Context from './Context.svelte'
import type Label from './Label.svelte'
import type Range from './Range.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Track from './Track.svelte'
import type ValueText from './ValueText.svelte'
import type View from './View.svelte'

export { useProgress } from '@ark-ui/svelte/progress'

export { default as Circle } from './Circle.svelte'
export { default as CircleRange } from './CircleRange.svelte'
export { default as CircleTrack } from './CircleTrack.svelte'
export { default as Context } from './Context.svelte'
export { default as Label } from './Label.svelte'
export { default as Range } from './Range.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Track } from './Track.svelte'
export { default as ValueText } from './ValueText.svelte'
export { default as View } from './View.svelte'

export type CircleProps = ComponentProps<typeof Circle>
export type CircleRangeProps = ComponentProps<typeof CircleRange>
export type CircleTrackProps = ComponentProps<typeof CircleTrack>
export type ContextProps = ComponentProps<typeof Context>
export type LabelProps = ComponentProps<typeof Label>
export type RangeProps = ComponentProps<typeof Range>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type TrackProps = ComponentProps<typeof Track>
export type ValueTextProps = ComponentProps<typeof ValueText>
export type ViewProps = ComponentProps<typeof View>
