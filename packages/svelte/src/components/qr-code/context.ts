import { createContext } from 'svelte'

import type { qrCode } from '@guillaumecatel/recipes/components/qr-code'

type Slots = ReturnType<typeof qrCode>

export const [getQrCodeVariants, setQrCodeVariants] = createContext<{
  readonly slots: Slots
}>()

export const useQrCodeVariants = getQrCodeVariants
