import { createContext } from 'svelte'

import type { toast } from '@guillaumecatel/recipes/components/toast'

type Slots = ReturnType<typeof toast>

export const [getToastVariants, setToastVariants] = createContext<{
  readonly slots: Slots
}>()

export const useToastVariants = getToastVariants
