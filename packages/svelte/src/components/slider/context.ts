import { createContext } from 'svelte'

import type { slider } from '@guillaumecatel/recipes/components/slider'

type Slots = ReturnType<typeof slider>

export const [getSliderVariants, setSliderVariants] = createContext<{
  readonly slots: Slots
}>()

export const useSliderVariants = getSliderVariants
