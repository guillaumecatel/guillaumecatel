import type { ComponentProps } from 'svelte'

import type Actions from './Actions.svelte'
import type Content from './Content.svelte'
import type Eyebrow from './Eyebrow.svelte'
import type Media from './Media.svelte'
import type Meta from './Meta.svelte'
import type Root from './Root.svelte'
import type Title from './Title.svelte'

export { default as Actions } from './Actions.svelte'
export { default as Content } from './Content.svelte'
export { default as Eyebrow } from './Eyebrow.svelte'
export { default as Media } from './Media.svelte'
export { default as Meta } from './Meta.svelte'
export { default as Root } from './Root.svelte'
export { default as Title } from './Title.svelte'

export type ActionsProps = ComponentProps<typeof Actions>
export type ContentProps = ComponentProps<typeof Content>
export type EyebrowProps = ComponentProps<typeof Eyebrow>
export type MediaProps = ComponentProps<typeof Media>
export type MetaProps = ComponentProps<typeof Meta>
export type RootProps = ComponentProps<typeof Root>
export type TitleProps = ComponentProps<typeof Title>
