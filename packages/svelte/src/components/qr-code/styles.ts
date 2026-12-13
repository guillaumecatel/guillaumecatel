import { tv } from 'tailwind-variants/lite'

import { trigger } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'relative inline-flex w-fit flex-col items-center gap-sm',
    downloadTrigger: trigger,
    frame:
      'size-(--ds-qr-code-size) rounded-element bg-(--ds-qr-code-bg) p-(--ds-qr-code-padding)',
    overlay:
      'absolute inset-x-0 top-0 flex aspect-square w-full items-center justify-center [&_img]:w-1/4 [&_img]:rounded-element-sm [&_img]:bg-(--ds-qr-code-bg) [&_img]:p-3xs',
    pattern: 'fill-(--ds-qr-code-fg)',
  },
  variants: {},
  defaultVariants: {},
})
