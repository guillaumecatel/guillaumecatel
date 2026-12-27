import { createContext } from 'svelte'

import type { ratingGroup } from '@guillaumecatel/recipes/components/rating-group'

type Slots = ReturnType<typeof ratingGroup>

export const [getRatingGroupVariants, setRatingGroupVariants] = createContext<{
  readonly slots: Slots
}>()

export const useRatingGroupVariants = getRatingGroupVariants
