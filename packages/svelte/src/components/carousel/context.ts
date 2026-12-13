import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getCarouselVariants, setCarouselVariants] = createContext<{
  readonly slots: Slots
}>()

export const useCarouselVariants = getCarouselVariants
