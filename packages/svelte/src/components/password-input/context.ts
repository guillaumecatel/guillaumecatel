import { createContext } from 'svelte'

import type { passwordInput } from '@guillaumecatel/recipes/components/password-input'

type Slots = ReturnType<typeof passwordInput>

export const [getPasswordInputVariants, setPasswordInputVariants] =
  createContext<{
    readonly slots: Slots
  }>()

export const usePasswordInputVariants = getPasswordInputVariants
