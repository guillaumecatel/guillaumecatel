import { createContext } from 'svelte'

import type { styles } from './styles'

type Slots = ReturnType<typeof styles>

export const [getFileUploadVariants, setFileUploadVariants] = createContext<{
  readonly slots: Slots
}>()

export const useFileUploadVariants = getFileUploadVariants
