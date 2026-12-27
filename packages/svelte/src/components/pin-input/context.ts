import { createContext } from 'svelte'

import type { pinInput } from '@guillaumecatel/recipes/components/pin-input'

type Slots = ReturnType<typeof pinInput>

export const [getPinInputVariants, setPinInputVariants] = createContext<{
  readonly slots: Slots
}>()

export const usePinInputVariants = getPinInputVariants
