import { createContext } from 'svelte'

import type { menu } from '@guillaumecatel/recipes/components/menu'

type Slots = ReturnType<typeof menu>

export const [getMenuVariants, setMenuVariants] = createContext<{
  readonly slots: Slots
}>()

export const useMenuVariants = getMenuVariants
