import { createContext } from 'svelte'

import type { marquee } from '@guillaumecatel/recipes/components/marquee'

type Slots = ReturnType<typeof marquee>

export const [getMarqueeVariants, setMarqueeVariants] = createContext<{
  readonly slots: Slots
}>()

export const useMarqueeVariants = getMarqueeVariants
