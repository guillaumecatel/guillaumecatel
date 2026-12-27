import type { ComponentProps } from 'svelte'

import type Artwork from './Artwork.svelte'
import type Audio from './Audio.svelte'
import type Captions from './Captions.svelte'
import type CaptionsTrigger from './CaptionsTrigger.svelte'
import type Controls from './Controls.svelte'
import type Description from './Description.svelte'
import type FullscreenTrigger from './FullscreenTrigger.svelte'
import type Header from './Header.svelte'
import type Info from './Info.svelte'
import type MuteTrigger from './MuteTrigger.svelte'
import type PipTrigger from './PipTrigger.svelte'
import type PlayTrigger from './PlayTrigger.svelte'
import type RateTrigger from './RateTrigger.svelte'
import type Root from './Root.svelte'
import type Seek from './Seek.svelte'
import type SeekTrigger from './SeekTrigger.svelte'
import type Spacer from './Spacer.svelte'
import type Time from './Time.svelte'
import type Title from './Title.svelte'
import type Video from './Video.svelte'
import type Viewport from './Viewport.svelte'
import type Volume from './Volume.svelte'

export type {
  Size,
  Variant,
} from '@guillaumecatel/recipes/components/media-player'

export { default as Artwork } from './Artwork.svelte'
export { default as Audio } from './Audio.svelte'
export { default as Captions } from './Captions.svelte'
export { default as CaptionsTrigger } from './CaptionsTrigger.svelte'
export { default as Controls } from './Controls.svelte'
export { default as Description } from './Description.svelte'
export { default as FullscreenTrigger } from './FullscreenTrigger.svelte'
export { default as Header } from './Header.svelte'
export { default as Info } from './Info.svelte'
export { default as MuteTrigger } from './MuteTrigger.svelte'
export { default as PipTrigger } from './PipTrigger.svelte'
export { default as PlayTrigger } from './PlayTrigger.svelte'
export { default as RateTrigger } from './RateTrigger.svelte'
export { default as Root } from './Root.svelte'
export { default as Seek } from './Seek.svelte'
export { default as SeekTrigger } from './SeekTrigger.svelte'
export { default as Spacer } from './Spacer.svelte'
export { formatTime, type MediaPlayerTranslations } from './state.svelte'
export { default as Time } from './Time.svelte'
export { default as Title } from './Title.svelte'
export { default as Video } from './Video.svelte'
export { default as Viewport } from './Viewport.svelte'
export { default as Volume } from './Volume.svelte'

export type ArtworkProps = ComponentProps<typeof Artwork>
export type AudioProps = ComponentProps<typeof Audio>
export type CaptionsProps = ComponentProps<typeof Captions>
export type CaptionsTriggerProps = ComponentProps<typeof CaptionsTrigger>
export type ControlsProps = ComponentProps<typeof Controls>
export type DescriptionProps = ComponentProps<typeof Description>
export type FullscreenTriggerProps = ComponentProps<typeof FullscreenTrigger>
export type HeaderProps = ComponentProps<typeof Header>
export type InfoProps = ComponentProps<typeof Info>
export type MuteTriggerProps = ComponentProps<typeof MuteTrigger>
export type PipTriggerProps = ComponentProps<typeof PipTrigger>
export type PlayTriggerProps = ComponentProps<typeof PlayTrigger>
export type RateTriggerProps = ComponentProps<typeof RateTrigger>
export type RootProps = ComponentProps<typeof Root>
export type SeekProps = ComponentProps<typeof Seek>
export type SeekTriggerProps = ComponentProps<typeof SeekTrigger>
export type SpacerProps = ComponentProps<typeof Spacer>
export type TimeProps = ComponentProps<typeof Time>
export type TitleProps = ComponentProps<typeof Title>
export type VideoProps = ComponentProps<typeof Video>
export type ViewportProps = ComponentProps<typeof Viewport>
export type VolumeProps = ComponentProps<typeof Volume>
