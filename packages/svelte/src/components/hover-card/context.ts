import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getHoverCardVariants, setHoverCardVariants] = createContext<{
  readonly slots: Slots
}>()

export const useHoverCardVariants = getHoverCardVariants
