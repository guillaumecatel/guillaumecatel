import { createContext } from 'svelte'

import type { swap } from '@guillaumecatel/recipes/components/swap'

type Slots = ReturnType<typeof swap>

export const [getSwapVariants, setSwapVariants] = createContext<{
  readonly slots: Slots
}>()

export const useSwapVariants = getSwapVariants
