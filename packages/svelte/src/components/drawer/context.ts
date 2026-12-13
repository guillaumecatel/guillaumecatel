import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getDrawerVariants, setDrawerVariants] = createContext<{
  readonly slots: Slots
}>()

export const useDrawerVariants = getDrawerVariants
