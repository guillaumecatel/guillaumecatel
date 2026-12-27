import { createContext } from 'svelte'

import type { avatar } from '@guillaumecatel/recipes/components/avatar'

type Slots = ReturnType<typeof avatar>

export const [getAvatarVariants, setAvatarVariants] = createContext<{
  readonly slots: Slots
}>()

export const useAvatarVariants = getAvatarVariants
