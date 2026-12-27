/**
 * A select with its label and its message, for a plain list of options. Its
 * icons come from `Icons.Provider`, or its `indicator` and `itemIndicator`.
 * Use `Select` for groups, a search or several values.
 *
 *   <SelectField.Root label="Country" options={…} bind:value />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
