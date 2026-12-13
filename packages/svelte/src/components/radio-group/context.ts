import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getRadioGroupVariants, setRadioGroupVariants] = createContext<{
  readonly slots: Slots
}>()

export const useRadioGroupVariants = getRadioGroupVariants
