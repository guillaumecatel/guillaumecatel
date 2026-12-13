import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getListboxVariants, setListboxVariants] = createContext<{
  readonly slots: Slots
}>()

export const useListboxVariants = getListboxVariants
