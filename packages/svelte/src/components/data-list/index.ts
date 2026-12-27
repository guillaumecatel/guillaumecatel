/**
 * Facts about one thing, a name and its value: one per line, or side by side.
 *
 *   <DataList.Root>
 *     <DataList.Item label="Released">2001</DataList.Item>
 *   </DataList.Root>
 */
import type { ComponentProps } from 'svelte'

import type Item from './Item.svelte'
import type Root from './Root.svelte'

export { default as Item } from './Item.svelte'
export { default as Root } from './Root.svelte'

export type ItemProps = ComponentProps<typeof Item>
export type RootProps = ComponentProps<typeof Root>
