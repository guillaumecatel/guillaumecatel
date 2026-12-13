import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getCheckboxVariants, setCheckboxVariants] = createContext<{
  readonly slots: Slots
}>()

export const useCheckboxVariants = getCheckboxVariants
