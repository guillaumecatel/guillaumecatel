import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getFieldVariants, setFieldVariants] = createContext<{
  readonly slots: Slots
}>()

export const useFieldVariants = getFieldVariants
