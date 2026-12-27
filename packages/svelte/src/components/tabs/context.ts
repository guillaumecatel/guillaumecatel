import { createContext } from 'svelte'

import type { tabs } from '@guillaumecatel/recipes/components/tabs'

type Slots = ReturnType<typeof tabs>

export const [getTabsVariants, setTabsVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTabsVariants = getTabsVariants
