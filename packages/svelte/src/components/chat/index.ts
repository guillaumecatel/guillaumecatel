import type { ComponentProps } from 'svelte'

import type Avatar from './Avatar.svelte'
import type Composer from './Composer.svelte'
import type Content from './Content.svelte'
import type Group from './Group.svelte'
import type Header from './Header.svelte'
import type Log from './Log.svelte'
import type Message from './Message.svelte'
import type Meta from './Meta.svelte'
import type Root from './Root.svelte'
import type Sender from './Sender.svelte'
import type Separator from './Separator.svelte'
import type Time from './Time.svelte'
import type Typing from './Typing.svelte'

export type { Side } from '@guillaumecatel/recipes/components/chat'

export { default as Avatar } from './Avatar.svelte'
export { default as Composer } from './Composer.svelte'
export { default as Content } from './Content.svelte'
export { default as Group } from './Group.svelte'
export { default as Header } from './Header.svelte'
export { default as Log } from './Log.svelte'
export { default as Message } from './Message.svelte'
export { default as Meta } from './Meta.svelte'
export { default as Root } from './Root.svelte'
export { default as Sender } from './Sender.svelte'
export { default as Separator } from './Separator.svelte'
export { default as Time } from './Time.svelte'
export { default as Typing } from './Typing.svelte'

export type AvatarProps = ComponentProps<typeof Avatar>
export type ComposerProps = ComponentProps<typeof Composer>
export type ContentProps = ComponentProps<typeof Content>
export type GroupProps = ComponentProps<typeof Group>
export type HeaderProps = ComponentProps<typeof Header>
export type LogProps = ComponentProps<typeof Log>
export type MessageProps = ComponentProps<typeof Message>
export type MetaProps = ComponentProps<typeof Meta>
export type RootProps = ComponentProps<typeof Root>
export type SenderProps = ComponentProps<typeof Sender>
export type SeparatorProps = ComponentProps<typeof Separator>
export type TimeProps = ComponentProps<typeof Time>
export type TypingProps = ComponentProps<typeof Typing>
