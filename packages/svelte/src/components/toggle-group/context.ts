import { createContext } from 'svelte'

import type { toggleGroup } from '@guillaumecatel/recipes/components/toggle-group'

type Slots = ReturnType<typeof toggleGroup>

export const [getToggleGroupVariants, setToggleGroupVariants] = createContext<{
  readonly slots: Slots
}>()

export const useToggleGroupVariants = getToggleGroupVariants
