import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export {
  type ButtonVariants,
  button as buttonStyles,
} from '@guillaumecatel/recipes/shared'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
