import { createContext } from 'svelte'

import type { combobox } from '@guillaumecatel/recipes/components/combobox'

type Slots = ReturnType<typeof combobox>

export const [getComboboxVariants, setComboboxVariants] = createContext<{
  readonly slots: Slots
}>()

export const useComboboxVariants = getComboboxVariants
