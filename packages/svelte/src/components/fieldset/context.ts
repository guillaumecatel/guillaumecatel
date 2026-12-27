import { createContext } from 'svelte'

import type { fieldset } from '@guillaumecatel/recipes/components/fieldset'

type Slots = ReturnType<typeof fieldset>

export const [getFieldsetVariants, setFieldsetVariants] = createContext<{
  readonly slots: Slots
}>()

export const useFieldsetVariants = getFieldsetVariants
