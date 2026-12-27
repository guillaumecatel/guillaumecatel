import { createContext } from 'svelte'

import type { splitter } from '@guillaumecatel/recipes/components/splitter'

type Slots = ReturnType<typeof splitter>

export const [getSplitterVariants, setSplitterVariants] = createContext<{
  readonly slots: Slots
}>()

export const useSplitterVariants = getSplitterVariants
