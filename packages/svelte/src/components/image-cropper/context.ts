import { createContext } from 'svelte'

import type { imageCropper } from '@guillaumecatel/recipes/components/image-cropper'

type Slots = ReturnType<typeof imageCropper>

export const [getImageCropperVariants, setImageCropperVariants] =
  createContext<{
    readonly slots: Slots
  }>()

export const useImageCropperVariants = getImageCropperVariants
