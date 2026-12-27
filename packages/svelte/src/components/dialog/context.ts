import { createContext } from 'svelte'

import type { dialog } from '@guillaumecatel/recipes/components/dialog'

type Slots = ReturnType<typeof dialog>

export const [getDialogVariants, setDialogVariants] = createContext<{
  readonly slots: Slots
}>()

export const useDialogVariants = getDialogVariants
