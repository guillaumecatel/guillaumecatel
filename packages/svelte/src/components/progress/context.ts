import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getProgressVariants, setProgressVariants] = createContext<{
  readonly slots: Slots
}>()

export const useProgressVariants = getProgressVariants
