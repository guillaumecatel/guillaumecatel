import type { ComponentProps } from 'svelte'

import type Actions from './Actions.svelte'
import type Content from './Content.svelte'
import type Description from './Description.svelte'
import type Header from './Header.svelte'
import type Root from './Root.svelte'
import type Title from './Title.svelte'

export type { Size } from '@guillaumecatel/recipes/components/section'

export { default as Actions } from './Actions.svelte'
export { default as Content } from './Content.svelte'
export { default as Description } from './Description.svelte'
export { default as Header } from './Header.svelte'
export { default as Root } from './Root.svelte'
export { default as Title } from './Title.svelte'

export type ActionsProps = ComponentProps<typeof Actions>
export type ContentProps = ComponentProps<typeof Content>
export type DescriptionProps = ComponentProps<typeof Description>
export type HeaderProps = ComponentProps<typeof Header>
export type RootProps = ComponentProps<typeof Root>
export type TitleProps = ComponentProps<typeof Title>
