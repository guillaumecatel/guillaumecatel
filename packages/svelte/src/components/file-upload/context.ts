import { createContext } from 'svelte'

import type { fileUpload } from '@guillaumecatel/recipes/components/file-upload'

type Slots = ReturnType<typeof fileUpload>

export const [getFileUploadVariants, setFileUploadVariants] = createContext<{
  readonly slots: Slots
}>()

export const useFileUploadVariants = getFileUploadVariants
