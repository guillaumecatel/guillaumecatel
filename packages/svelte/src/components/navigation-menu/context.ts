import { createContext } from 'svelte'

import type { navigationMenu } from '@guillaumecatel/recipes/components/navigation-menu'

type Slots = ReturnType<typeof navigationMenu>

export const [getNavigationMenuVariants, setNavigationMenuVariants] =
  createContext<{
    readonly slots: Slots
  }>()

export const useNavigationMenuVariants = getNavigationMenuVariants
