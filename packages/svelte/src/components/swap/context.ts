import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getSwapVariants, setSwapVariants] = createContext<{
  readonly slots: Slots
}>()

export const useSwapVariants = getSwapVariants
