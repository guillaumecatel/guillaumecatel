/**
 * A number with its label and its message, assembled from `NumberInput` and
 * `Field`: its value is a number, `undefined` while the field is empty. Its
 * icons come from `Icons.Provider`, or its `increment` and `decrement`.
 *
 *   <NumberField.Root label="Quantity" min={1} bind:value />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
