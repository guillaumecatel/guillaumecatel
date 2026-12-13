import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export type { LayoutElement } from '../../utils/layout'
export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
