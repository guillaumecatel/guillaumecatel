import { createContext } from 'svelte'

import type { popover } from '@guillaumecatel/recipes/components/popover'

type Slots = ReturnType<typeof popover>

export const [getPopoverVariants, setPopoverVariants] = createContext<{
  readonly slots: Slots
}>()

export const usePopoverVariants = getPopoverVariants
