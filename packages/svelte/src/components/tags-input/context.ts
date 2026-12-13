import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getTagsInputVariants, setTagsInputVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTagsInputVariants = getTagsInputVariants
