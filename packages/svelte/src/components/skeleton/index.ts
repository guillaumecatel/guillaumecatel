import type { ComponentProps } from 'svelte'

import type Block from './Block.svelte'
import type Root from './Root.svelte'
import type Text from './Text.svelte'

export { default as Block } from './Block.svelte'
export { default as Root } from './Root.svelte'
export { default as Text } from './Text.svelte'

export type BlockProps = ComponentProps<typeof Block>
export type RootProps = ComponentProps<typeof Root>
export type TextProps = ComponentProps<typeof Text>
