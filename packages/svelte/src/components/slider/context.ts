import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getSliderVariants, setSliderVariants] = createContext<{
  readonly slots: Slots
}>()

export const useSliderVariants = getSliderVariants
