import { createContext } from 'svelte'

import type { hoverCard } from '@guillaumecatel/recipes/components/hover-card'

type Slots = ReturnType<typeof hoverCard>

export const [getHoverCardVariants, setHoverCardVariants] = createContext<{
  readonly slots: Slots
}>()

export const useHoverCardVariants = getHoverCardVariants
