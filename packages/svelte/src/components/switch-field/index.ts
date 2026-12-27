/**
 * A switch and its label, shown or only read, assembled from the parts of
 * `Switch`.
 *
 *   <SwitchField.Root label="Notifications" bind:checked />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
