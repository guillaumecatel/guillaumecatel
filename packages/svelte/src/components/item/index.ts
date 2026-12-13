import type { ComponentProps } from 'svelte'

import type Actions from './Actions.svelte'
import type Content from './Content.svelte'
import type Description from './Description.svelte'
import type Media from './Media.svelte'
import type MediaOverlay from './MediaOverlay.svelte'
import type Root from './Root.svelte'
import type Title from './Title.svelte'

export { default as Actions } from './Actions.svelte'
export { default as Content } from './Content.svelte'
export { default as Description } from './Description.svelte'
export { default as Media } from './Media.svelte'
export { default as MediaOverlay } from './MediaOverlay.svelte'
export { default as Root } from './Root.svelte'
export { default as Title } from './Title.svelte'

export type ActionsProps = ComponentProps<typeof Actions>
export type ContentProps = ComponentProps<typeof Content>
export type DescriptionProps = ComponentProps<typeof Description>
export type MediaProps = ComponentProps<typeof Media>
export type MediaOverlayProps = ComponentProps<typeof MediaOverlay>
export type RootProps = ComponentProps<typeof Root>
export type TitleProps = ComponentProps<typeof Title>
