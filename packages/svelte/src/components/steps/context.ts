import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getStepsVariants, setStepsVariants] = createContext<{
  readonly slots: Slots
}>()

export const useStepsVariants = getStepsVariants
