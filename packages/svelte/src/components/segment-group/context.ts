import { createContext } from 'svelte'

import type { segmentGroup } from '@guillaumecatel/recipes/components/segment-group'

type Slots = ReturnType<typeof segmentGroup>

export const [getSegmentGroupVariants, setSegmentGroupVariants] =
  createContext<{
    readonly slots: Slots
  }>()

export const useSegmentGroupVariants = getSegmentGroupVariants
