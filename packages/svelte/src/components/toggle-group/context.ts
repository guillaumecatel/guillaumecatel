import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getToggleGroupVariants, setToggleGroupVariants] = createContext<{
  readonly slots: Slots
}>()

export const useToggleGroupVariants = getToggleGroupVariants
