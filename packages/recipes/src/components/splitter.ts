import { tv } from 'tailwind-variants/lite'

export const splitter = tv({
  slots: {
    root: 'flex size-full data-[orientation=vertical]:flex-col',
    panel: 'flex min-h-0 min-w-0 overflow-auto text-body-md',
    resizeTrigger: [
      'group/handle relative flex shrink-0 items-center justify-center outline-none',
      'data-[orientation=horizontal]:w-(--ds-splitter-handle-size) data-[orientation=horizontal]:cursor-col-resize',
      'data-[orientation=vertical]:h-(--ds-splitter-handle-size) data-[orientation=vertical]:cursor-row-resize',
      'focus-visible:focus-ring data-disabled:cursor-default',
    ],
    resizeTriggerIndicator: [
      'rounded-full bg-(--ds-splitter-handle) transition-control',
      'in-data-[orientation=horizontal]:h-full in-data-[orientation=horizontal]:w-(--ds-splitter-handle-thickness)',
      'in-data-[orientation=vertical]:w-full in-data-[orientation=vertical]:h-(--ds-splitter-handle-thickness)',
      'group-hover/handle:bg-(--ds-splitter-handle-active) group-data-dragging/handle:bg-(--ds-splitter-handle-active) group-focus-visible/handle:bg-(--ds-splitter-handle-active)',
    ],
  },
  variants: {},
  defaultVariants: {},
})
