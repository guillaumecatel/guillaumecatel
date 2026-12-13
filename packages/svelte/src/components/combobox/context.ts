import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getComboboxVariants, setComboboxVariants] = createContext<{
  readonly slots: Slots
}>()

export const useComboboxVariants = getComboboxVariants
