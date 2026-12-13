import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getMarqueeVariants, setMarqueeVariants] = createContext<{
  readonly slots: Slots
}>()

export const useMarqueeVariants = getMarqueeVariants
