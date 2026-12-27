import type { ComponentProps } from 'svelte'

import type Addon from './Addon.svelte'
import type Control from './Control.svelte'
import type Group from './Group.svelte'
import type Root from './Root.svelte'

export {
  type InputVariants,
  input as inputStyles,
} from '@guillaumecatel/recipes/shared'

export { default as Addon } from './Addon.svelte'
export { default as Control } from './Control.svelte'
export { default as Group } from './Group.svelte'
export { default as Root } from './Root.svelte'

export type AddonProps = ComponentProps<typeof Addon>
export type ControlProps = ComponentProps<typeof Control>
export type GroupProps = ComponentProps<typeof Group>
export type RootProps = ComponentProps<typeof Root>
