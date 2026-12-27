import { createContext } from 'svelte'

import type { select } from '@guillaumecatel/recipes/components/select'

type Slots = ReturnType<typeof select>

export const [getSelectVariants, setSelectVariants] = createContext<{
  readonly slots: Slots
}>()

export const useSelectVariants = getSelectVariants
