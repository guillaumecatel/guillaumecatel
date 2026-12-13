import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getDatePickerVariants, setDatePickerVariants] = createContext<{
  readonly slots: Slots
}>()

export const useDatePickerVariants = getDatePickerVariants
