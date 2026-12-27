import { createContext } from 'svelte'

import type { carousel } from '@guillaumecatel/recipes/components/carousel'

type Slots = ReturnType<typeof carousel>

export const [getCarouselVariants, setCarouselVariants] = createContext<{
  readonly slots: Slots
}>()

export const useCarouselVariants = getCarouselVariants
