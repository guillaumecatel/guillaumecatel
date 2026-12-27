/**
 * A slider of one value, with its label and its value written beside it,
 * assembled from the parts of `Slider`. Use `Slider` for a range.
 *
 *   <SliderField.Root label="Distance" max={50} format={…} bind:value />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
