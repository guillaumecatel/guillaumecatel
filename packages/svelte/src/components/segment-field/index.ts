/**
 * A choice between a few options side by side, with a label read and not shown,
 * assembled from the parts of `SegmentGroup`.
 *
 *   <SegmentField.Root label="Period" options={…} bind:value />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
