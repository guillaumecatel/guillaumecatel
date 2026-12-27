import { tv } from 'tailwind-variants/lite'

export const accordion = tv({
  slots: {
    root: 'flex w-full',
    item: 'flex border-border [overflow-anchor:none]',
    // The end spacing is a pseudo-element: padding would stay visible while
    // the size animates down to 0.
    itemContent: [
      'flex overflow-hidden text-body-md text-fg-muted',
      'after:shrink-0 after:content-[""]',
    ],
    itemTrigger: [
      'flex cursor-pointer items-center justify-between gap-(--ds-accordion-gap) py-(--ds-accordion-padding-y) px-(--ds-accordion-padding-x)',
      'text-start text-action-lg text-fg outline-none transition-control hover:text-action-fg focus-visible:focus-ring',
      'disabled:cursor-not-allowed disabled:text-fg-disabled',
    ],
    itemIndicator:
      'inline-flex shrink-0 items-center justify-center text-fg-muted transition-layout data-[state=open]:rotate-180 [&_svg]:size-icon-sm',
  },
  variants: {
    orientation: {
      vertical: {
        root: 'flex-col',
        item: 'flex-col border-b',
        itemTrigger: 'w-full flex-row',
        itemContent: [
          'flex-col px-(--ds-accordion-padding-x) after:h-(--ds-accordion-padding-y)',
          'data-[state=open]:animate-collapse-down data-[state=closed]:animate-collapse-up',
        ],
      },
      horizontal: {
        root: 'flex-row',
        item: 'flex-row border-e',
        itemTrigger: 'h-full flex-row [writing-mode:sideways-lr]',
        itemContent: [
          'max-w-layout-xs flex-row py-(--ds-accordion-padding-y) before:w-(--ds-accordion-gap) after:w-(--ds-accordion-padding-y)',
          'before:shrink-0 before:content-[""]',
          'data-[state=open]:animate-expand-x data-[state=closed]:animate-collapse-x',
        ],
      },
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
})
