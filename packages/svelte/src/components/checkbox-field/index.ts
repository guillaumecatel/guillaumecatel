/**
 * One checkbox and its label, assembled from the parts of `Checkbox`. Its mark
 * comes from `Icons.Provider`, or its `indicator`.
 *
 *   <CheckboxField.Root label="Remember me" bind:checked />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
