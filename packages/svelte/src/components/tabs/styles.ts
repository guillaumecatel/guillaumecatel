import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-md data-[orientation=vertical]:flex-row',
    content: 'text-body-md text-fg outline-none focus-visible:focus-ring',
    indicator: [
      'bg-(--ds-tabs-indicator) [--transition-duration:var(--ds-duration-normal)] [--transition-timing-function:var(--ds-easing-standard)]',
      'data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:h-(--ds-tabs-indicator-thickness) data-[orientation=horizontal]:w-(--width) data-[orientation=horizontal]:left-(--left)',
      'data-[orientation=vertical]:start-0 data-[orientation=vertical]:w-(--ds-tabs-indicator-thickness) data-[orientation=vertical]:h-(--height) data-[orientation=vertical]:top-(--top)',
    ],
    list: [
      'relative flex shrink-0 border-border',
      // Short of room, the tabs scroll instead of leaving the screen.
      'data-[orientation=horizontal]:items-center data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:border-b data-[orientation=horizontal]:[scrollbar-width:none]',
      'data-[orientation=vertical]:flex-col data-[orientation=vertical]:border-s',
    ],
    trigger: [
      'relative inline-flex cursor-pointer select-none items-center justify-center gap-2xs whitespace-nowrap rounded-t-(--ds-tabs-radius) [&_svg]:size-icon-sm [&_svg]:shrink-0',
      'text-fg-muted outline-none transition-control hover:text-fg focus-visible:focus-ring-inset',
      'data-selected:text-fg',
      'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled',
      'data-[orientation=vertical]:justify-start data-[orientation=vertical]:rounded-none',
    ],
  },
  variants: {
    size: {
      sm: {
        trigger:
          'h-(--ds-tabs-height-sm) px-(--ds-tabs-padding-x-sm) text-action-sm',
      },
      md: {
        trigger:
          'h-(--ds-tabs-height-md) px-(--ds-tabs-padding-x-md) text-action-md',
      },
      lg: {
        trigger:
          'h-(--ds-tabs-height-lg) px-(--ds-tabs-padding-x-lg) text-action-lg',
      },
    },
  },
  defaultVariants: { size: 'md' },
})
