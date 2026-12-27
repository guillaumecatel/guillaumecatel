import { createContext } from 'svelte'

import type { toc } from '@guillaumecatel/recipes/components/toc'

type Slots = ReturnType<typeof toc>

export const [getTocVariants, setTocVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTocVariants = getTocVariants
