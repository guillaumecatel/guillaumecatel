import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getSelectVariants, setSelectVariants] = createContext<{
  readonly slots: Slots
}>()

export const useSelectVariants = getSelectVariants
