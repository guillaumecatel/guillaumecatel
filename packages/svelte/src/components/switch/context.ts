import { createContext } from 'svelte'

import type { switchRecipe } from '@guillaumecatel/recipes/components/switch'

type Slots = ReturnType<typeof switchRecipe>

export const [getSwitchVariants, setSwitchVariants] = createContext<{
  readonly slots: Slots
}>()

export const useSwitchVariants = getSwitchVariants
