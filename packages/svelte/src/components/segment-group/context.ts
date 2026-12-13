import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getSegmentGroupVariants, setSegmentGroupVariants] =
  createContext<{
    readonly slots: Slots
  }>()

export const useSegmentGroupVariants = getSegmentGroupVariants
