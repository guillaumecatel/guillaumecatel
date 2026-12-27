import { createContext } from 'svelte'

import { card } from '@guillaumecatel/recipes/components/card'

type Slots = ReturnType<typeof card>

const [getCardVariants, setCardVariants, hasCardVariants] = createContext<{
  readonly slots: Slots
}>()

export { getCardVariants, setCardVariants }

/**
 * Styles of the parts. Only the root has variants: a part rendered without
 * its root (an Astro page renders each component on its own, without the
 * context of its parent) falls back to the default styles.
 */
export const useCardVariants = (): { readonly slots: Slots } =>
  hasCardVariants() ? getCardVariants() : { slots: card() }
