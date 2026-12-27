import { createContext } from 'svelte'

import type { toggle } from '@guillaumecatel/recipes/components/toggle'

type Slots = ReturnType<typeof toggle>

export const [getToggleVariants, setToggleVariants] = createContext<{
  readonly slots: Slots
}>()

export const useToggleVariants = getToggleVariants
