/**
 * How far along a short journey is, one mark per step.
 *
 *   <StepBar.Root label="Step 2 of 5" count={5} value={2} />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
