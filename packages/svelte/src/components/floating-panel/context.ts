import { createContext } from 'svelte'

import type { floatingPanel } from '@guillaumecatel/recipes/components/floating-panel'

type Slots = ReturnType<typeof floatingPanel>

export const [getFloatingPanelVariants, setFloatingPanelVariants] =
  createContext<{
    readonly slots: Slots
  }>()

export const useFloatingPanelVariants = getFloatingPanelVariants
