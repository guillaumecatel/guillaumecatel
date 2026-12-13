import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getNavigationMenuVariants, setNavigationMenuVariants] =
  createContext<{
    readonly slots: Slots
  }>()

export const useNavigationMenuVariants = getNavigationMenuVariants
