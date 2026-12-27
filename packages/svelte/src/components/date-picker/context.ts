import { createContext } from 'svelte'

import type { datePicker } from '@guillaumecatel/recipes/components/date-picker'

type Slots = ReturnType<typeof datePicker>

export const [getDatePickerVariants, setDatePickerVariants] = createContext<{
  readonly slots: Slots
}>()

export const useDatePickerVariants = getDatePickerVariants
