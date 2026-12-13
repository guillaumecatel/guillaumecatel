import { tv } from 'tailwind-variants/lite'

import { iconTrigger, label, trigger } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col items-start gap-sm',
    clearTrigger: trigger,
    dropzone: [
      'flex w-full cursor-pointer flex-col items-center justify-center gap-xs text-center',
      'rounded-(--ds-file-upload-dropzone-radius) border-(length:--ds-file-upload-border-width) border-dashed border-(--ds-file-upload-dropzone-border) bg-surface p-(--ds-file-upload-dropzone-padding)',
      'text-body-sm text-fg-muted outline-none transition-control',
      'hover:border-(--ds-file-upload-dropzone-border-active) focus-visible:focus-ring',
      'data-dragging:border-(--ds-file-upload-dropzone-border-active) data-dragging:bg-(--ds-file-upload-dropzone-bg-active) data-dragging:text-accent-fg',
      'data-invalid:border-danger-solid data-disabled:cursor-not-allowed data-disabled:opacity-(--ds-opacity-disabled)',
    ],
    hiddenInput: '',
    item: 'flex w-full items-center gap-sm rounded-element border border-border bg-surface p-sm',
    itemDeleteTrigger: `${iconTrigger} ms-auto`,
    itemGroup: 'flex w-full flex-col gap-xs empty:hidden',
    itemName: 'min-w-0 flex-1 truncate text-action-md text-fg',
    itemPreview: 'shrink-0',
    itemPreviewImage:
      'size-(--ds-file-upload-preview-size) rounded-element-sm object-cover',
    itemSizeText: 'text-caption text-fg-muted',
    label,
    trigger,
  },
  variants: {},
  defaultVariants: {},
})
