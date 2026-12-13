import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getToggleVariants, setToggleVariants] = createContext<{
  readonly slots: Slots
}>()

export const useToggleVariants = getToggleVariants
