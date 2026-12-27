import { createContext } from 'svelte'

import type { tooltip } from '@guillaumecatel/recipes/components/tooltip'

type Slots = ReturnType<typeof tooltip>

export const [getTooltipVariants, setTooltipVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTooltipVariants = getTooltipVariants
