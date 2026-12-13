import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getQrCodeVariants, setQrCodeVariants] = createContext<{
  readonly slots: Slots
}>()

export const useQrCodeVariants = getQrCodeVariants
