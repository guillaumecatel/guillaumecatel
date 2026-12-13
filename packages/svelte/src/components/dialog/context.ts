import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getDialogVariants, setDialogVariants] = createContext<{
  readonly slots: Slots
}>()

export const useDialogVariants = getDialogVariants
