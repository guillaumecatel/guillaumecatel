import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getRatingGroupVariants, setRatingGroupVariants] = createContext<{
  readonly slots: Slots
}>()

export const useRatingGroupVariants = getRatingGroupVariants
