/**
 * Top of a screen of an app: the way back, its title and its actions.
 *
 *   <AppBar.Root>
 *     <AppBar.Back href="/albums" label="My albums" />
 *     <AppBar.Title>Discovery</AppBar.Title>
 *     <AppBar.Actions>…</AppBar.Actions>
 *   </AppBar.Root>
 */
import type { ComponentProps } from 'svelte'

import type Actions from './Actions.svelte'
import type Back from './Back.svelte'
import type Root from './Root.svelte'
import type Title from './Title.svelte'

export { default as Actions } from './Actions.svelte'
export { default as Back } from './Back.svelte'
export { default as Root } from './Root.svelte'
export { default as Title } from './Title.svelte'

export type ActionsProps = ComponentProps<typeof Actions>
export type BackProps = ComponentProps<typeof Back>
export type RootProps = ComponentProps<typeof Root>
export type TitleProps = ComponentProps<typeof Title>
