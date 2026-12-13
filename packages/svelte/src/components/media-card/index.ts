import type { ComponentProps } from 'svelte'

import type Action from './Action.svelte'
import type Content from './Content.svelte'
import type Description from './Description.svelte'
import type Media from './Media.svelte'
import type Root from './Root.svelte'
import type Title from './Title.svelte'

export { default as Action } from './Action.svelte'
export { default as Content } from './Content.svelte'
export { default as Description } from './Description.svelte'
export { default as Media } from './Media.svelte'
export { default as Root } from './Root.svelte'
export { default as Title } from './Title.svelte'

export type ActionProps = ComponentProps<typeof Action>
export type ContentProps = ComponentProps<typeof Content>
export type DescriptionProps = ComponentProps<typeof Description>
export type MediaProps = ComponentProps<typeof Media>
export type RootProps = ComponentProps<typeof Root>
export type TitleProps = ComponentProps<typeof Title>
