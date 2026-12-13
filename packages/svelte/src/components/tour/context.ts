import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getTourVariants, setTourVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTourVariants = getTourVariants
