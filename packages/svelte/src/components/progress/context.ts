import { createContext } from 'svelte'

import type { progress } from '@guillaumecatel/recipes/components/progress'

type Slots = ReturnType<typeof progress>

export const [getProgressVariants, setProgressVariants] = createContext<{
  readonly slots: Slots
}>()

export const useProgressVariants = getProgressVariants
