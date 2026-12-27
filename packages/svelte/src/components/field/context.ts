import { createContext } from 'svelte'

import type { field } from '@guillaumecatel/recipes/components/field'

type Slots = ReturnType<typeof field>

export const [getFieldVariants, setFieldVariants] = createContext<{
  readonly slots: Slots
}>()

export const useFieldVariants = getFieldVariants
