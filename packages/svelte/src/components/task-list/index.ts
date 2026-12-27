/**
 * A few things to do to get started, each with its action, checked once done.
 *
 *   <TaskList.Root>
 *     <TaskList.Item label="Add a photo" doneLabel="Done" {done}>
 *       {#snippet icon()}<CameraIcon />{/snippet}
 *       <Button.Root href="/profile">Add</Button.Root>
 *     </TaskList.Item>
 *   </TaskList.Root>
 */
import type { ComponentProps } from 'svelte'

import type Item from './Item.svelte'
import type Root from './Root.svelte'

export { default as Item } from './Item.svelte'
export { default as Root } from './Root.svelte'

export type ItemProps = ComponentProps<typeof Item>
export type RootProps = ComponentProps<typeof Root>
