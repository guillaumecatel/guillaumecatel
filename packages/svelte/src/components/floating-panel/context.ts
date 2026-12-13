import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getFloatingPanelVariants, setFloatingPanelVariants] =
  createContext<{
    readonly slots: Slots
  }>()

export const useFloatingPanelVariants = getFloatingPanelVariants
