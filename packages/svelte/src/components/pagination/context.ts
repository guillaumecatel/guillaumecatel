import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getPaginationVariants, setPaginationVariants] = createContext<{
  readonly slots: Slots
}>()

export const usePaginationVariants = getPaginationVariants
