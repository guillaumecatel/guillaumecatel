import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getAccordionVariants, setAccordionVariants] = createContext<{
  readonly slots: Slots
}>()

export const useAccordionVariants = getAccordionVariants
