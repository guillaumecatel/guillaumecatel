import { createContext } from 'svelte'

import type { radioGroup } from '@guillaumecatel/recipes/components/radio-group'

type Slots = ReturnType<typeof radioGroup>

export const [getRadioGroupVariants, setRadioGroupVariants] = createContext<{
  readonly slots: Slots
}>()

export const useRadioGroupVariants = getRadioGroupVariants
