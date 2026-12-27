import { tv } from 'tailwind-variants/lite'

export const imageCropper = tv({
  slots: {
    root: 'relative w-full overflow-hidden rounded-surface bg-surface-sunken',
    grid: [
      'pointer-events-none absolute inset-0 border-(--ds-image-cropper-selection)/50',
      'data-[axis=horizontal]:inset-y-1/3 data-[axis=horizontal]:border-y',
      'data-[axis=vertical]:inset-x-1/3 data-[axis=vertical]:border-x',
    ],
    handle: [
      'size-(--ds-image-cropper-handle-size) rounded-full border-(length:--ds-border-width-md) border-surface bg-(--ds-image-cropper-handle) outline-none focus-visible:focus-ring',
    ],
    image: 'block max-w-full select-none',
    selection: [
      'border-(length:--ds-image-cropper-border-width) border-(--ds-image-cropper-selection) outline-none',
      'shadow-[0_0_0_100vmax_var(--ds-image-cropper-overlay)] focus-visible:focus-ring',
    ],
    viewport: 'relative overflow-hidden',
  },
  variants: {},
  defaultVariants: {},
})
