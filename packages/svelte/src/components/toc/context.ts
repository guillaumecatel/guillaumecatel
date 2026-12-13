import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getTocVariants, setTocVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTocVariants = getTocVariants
