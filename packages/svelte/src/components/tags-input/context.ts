import { createContext } from 'svelte'

import type { tagsInput } from '@guillaumecatel/recipes/components/tags-input'

type Slots = ReturnType<typeof tagsInput>

export const [getTagsInputVariants, setTagsInputVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTagsInputVariants = getTagsInputVariants
