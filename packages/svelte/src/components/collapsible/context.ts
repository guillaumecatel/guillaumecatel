import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getCollapsibleVariants, setCollapsibleVariants] = createContext<{
  readonly slots: Slots
}>()

export const useCollapsibleVariants = getCollapsibleVariants
