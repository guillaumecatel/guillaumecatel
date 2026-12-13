import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getTooltipVariants, setTooltipVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTooltipVariants = getTooltipVariants
