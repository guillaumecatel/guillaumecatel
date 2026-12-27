/**
 * The first link of a page: it takes the keyboard past the header, straight to the
 * content, and shows only with the focus.
 *
 *   <SkipLink.Root href="#main">Skip to content</SkipLink.Root>
 *   …
 *   <main id="main" tabindex="-1">
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
