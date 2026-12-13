import type { ComponentProps } from 'svelte'

import type Actions from './Actions.svelte'
import type Author from './Author.svelte'
import type Avatar from './Avatar.svelte'
import type Body from './Body.svelte'
import type Composer from './Composer.svelte'
import type ComposerActions from './ComposerActions.svelte'
import type Content from './Content.svelte'
import type Header from './Header.svelte'
import type Replies from './Replies.svelte'
import type Root from './Root.svelte'
import type Thread from './Thread.svelte'
import type Time from './Time.svelte'

export { default as Actions } from './Actions.svelte'
export { default as Author } from './Author.svelte'
export { default as Avatar } from './Avatar.svelte'
export { default as Body } from './Body.svelte'
export { default as Composer } from './Composer.svelte'
export { default as ComposerActions } from './ComposerActions.svelte'
export { default as Content } from './Content.svelte'
export { default as Header } from './Header.svelte'
export { default as Replies } from './Replies.svelte'
export { default as Root } from './Root.svelte'
export { default as Thread } from './Thread.svelte'
export { default as Time } from './Time.svelte'

export type ActionsProps = ComponentProps<typeof Actions>
export type AuthorProps = ComponentProps<typeof Author>
export type AvatarProps = ComponentProps<typeof Avatar>
export type BodyProps = ComponentProps<typeof Body>
export type ComposerProps = ComponentProps<typeof Composer>
export type ComposerActionsProps = ComponentProps<typeof ComposerActions>
export type ContentProps = ComponentProps<typeof Content>
export type HeaderProps = ComponentProps<typeof Header>
export type RepliesProps = ComponentProps<typeof Replies>
export type RootProps = ComponentProps<typeof Root>
export type ThreadProps = ComponentProps<typeof Thread>
export type TimeProps = ComponentProps<typeof Time>
