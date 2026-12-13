import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getPinInputVariants, setPinInputVariants] = createContext<{
  readonly slots: Slots
}>()

export const usePinInputVariants = getPinInputVariants
