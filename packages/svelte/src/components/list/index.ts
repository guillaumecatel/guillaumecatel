/**
 * Things of one kind, one per line: a line between them, or a tile each.
 *
 *   <List.Root variant="tiles">
 *     <List.Item>…</List.Item>
 *   </List.Root>
 */
import type { ComponentProps } from 'svelte'

import type Item from './Item.svelte'
import type Root from './Root.svelte'

export { default as Item } from './Item.svelte'
export { default as Root } from './Root.svelte'

export type ItemProps = ComponentProps<typeof Item>
export type RootProps = ComponentProps<typeof Root>
