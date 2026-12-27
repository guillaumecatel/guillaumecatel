/**
 * Links to two or three places as one control, the current one raised.
 *
 *   <SegmentNav.Root label="Account" links={[…]} current="/billing" />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
