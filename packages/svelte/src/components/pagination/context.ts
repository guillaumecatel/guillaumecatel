import { createContext } from 'svelte'

import type { pagination } from '@guillaumecatel/recipes/components/pagination'

type Slots = ReturnType<typeof pagination>

export const [getPaginationVariants, setPaginationVariants] = createContext<{
  readonly slots: Slots
}>()

export const usePaginationVariants = getPaginationVariants
