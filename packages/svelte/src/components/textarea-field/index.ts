/**
 * A multi-line text field with its label and its message, assembled from the
 * parts of `Field`.
 *
 *   <TextareaField.Root label="Message" rows={4} bind:value error={…} />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
