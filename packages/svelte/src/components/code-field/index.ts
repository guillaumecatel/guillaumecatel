/**
 * A code received by text message or email, with its label and its message,
 * assembled from `PinInput` and `Field`: its value is one string.
 *
 *   <CodeField.Root label="Code" bind:value onComplete={send} />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
