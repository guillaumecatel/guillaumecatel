import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getPasswordInputVariants, setPasswordInputVariants] =
  createContext<{
    readonly slots: Slots
  }>()

export const usePasswordInputVariants = getPasswordInputVariants
