import { createContext } from 'svelte'

import type { accordion } from '@guillaumecatel/recipes/components/accordion'

type Slots = ReturnType<typeof accordion>

export const [getAccordionVariants, setAccordionVariants] = createContext<{
  readonly slots: Slots
}>()

export const useAccordionVariants = getAccordionVariants
