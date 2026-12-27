import { createContext } from 'svelte'

import type { editable } from '@guillaumecatel/recipes/components/editable'

type Slots = ReturnType<typeof editable>

export const [getEditableVariants, setEditableVariants] = createContext<{
  readonly slots: Slots
}>()

export const useEditableVariants = getEditableVariants
