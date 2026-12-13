import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getFieldsetVariants, setFieldsetVariants] = createContext<{
  readonly slots: Slots
}>()

export const useFieldsetVariants = getFieldsetVariants
