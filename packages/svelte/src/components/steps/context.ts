import { createContext } from 'svelte'

import type { steps } from '@guillaumecatel/recipes/components/steps'

type Slots = ReturnType<typeof steps>

export const [getStepsVariants, setStepsVariants] = createContext<{
  readonly slots: Slots
}>()

export const useStepsVariants = getStepsVariants
