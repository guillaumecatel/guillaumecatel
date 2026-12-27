import { createContext } from 'svelte'

import type { collapsible } from '@guillaumecatel/recipes/components/collapsible'

type Slots = ReturnType<typeof collapsible>

export const [getCollapsibleVariants, setCollapsibleVariants] = createContext<{
  readonly slots: Slots
}>()

export const useCollapsibleVariants = getCollapsibleVariants
