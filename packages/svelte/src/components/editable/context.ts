import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getEditableVariants, setEditableVariants] = createContext<{
  readonly slots: Slots
}>()

export const useEditableVariants = getEditableVariants
