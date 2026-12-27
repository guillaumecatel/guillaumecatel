import { createContext } from 'svelte'

import type { drawer } from '@guillaumecatel/recipes/components/drawer'

type Slots = ReturnType<typeof drawer>

export const [getDrawerVariants, setDrawerVariants] = createContext<{
  readonly slots: Slots
}>()

export const useDrawerVariants = getDrawerVariants
