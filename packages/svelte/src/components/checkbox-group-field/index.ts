/**
 * Several choices of a list, one checkbox each, with their legend and their
 * message, assembled from `Checkbox` and `Fieldset`.
 *
 *   <CheckboxGroupField.Root legend="Days" options={…} bind:value />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
