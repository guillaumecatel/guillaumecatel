import { createContext } from 'svelte'

import type { numberInput } from '@guillaumecatel/recipes/components/number-input'

type Slots = ReturnType<typeof numberInput>

export const [getNumberInputVariants, setNumberInputVariants] = createContext<{
  readonly slots: Slots
}>()

export const useNumberInputVariants = getNumberInputVariants
