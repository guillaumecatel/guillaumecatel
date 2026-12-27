import { createContext } from 'svelte'

import type { timer } from '@guillaumecatel/recipes/components/timer'

type Slots = ReturnType<typeof timer>

export const [getTimerVariants, setTimerVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTimerVariants = getTimerVariants
