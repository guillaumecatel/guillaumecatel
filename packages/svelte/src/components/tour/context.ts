import { createContext } from 'svelte'

import type { tour } from '@guillaumecatel/recipes/components/tour'

type Slots = ReturnType<typeof tour>

export const [getTourVariants, setTourVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTourVariants = getTourVariants
