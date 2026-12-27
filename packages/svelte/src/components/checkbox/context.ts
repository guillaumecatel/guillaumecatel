import { createContext } from 'svelte'

import type { checkbox } from '@guillaumecatel/recipes/components/checkbox'

type Slots = ReturnType<typeof checkbox>

export const [getCheckboxVariants, setCheckboxVariants] = createContext<{
  readonly slots: Slots
}>()

export const useCheckboxVariants = getCheckboxVariants
