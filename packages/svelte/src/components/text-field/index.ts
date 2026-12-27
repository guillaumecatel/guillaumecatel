/**
 * A text field with its label and its message, assembled from the parts of
 * `Field`. Use `Field` for anything else in it (an addon, a counter).
 *
 *   <TextField.Root label="Email" type="email" bind:value error={…} />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
