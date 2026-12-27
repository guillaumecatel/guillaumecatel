import { createContext } from 'svelte'

import type { listbox } from '@guillaumecatel/recipes/components/listbox'

type Slots = ReturnType<typeof listbox>

export const [getListboxVariants, setListboxVariants] = createContext<{
  readonly slots: Slots
}>()

export const useListboxVariants = getListboxVariants
