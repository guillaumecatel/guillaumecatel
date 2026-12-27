import { tv } from 'tailwind-variants/lite'

import {
  bareInput,
  button,
  iconTrigger,
  input,
  inputAddon,
  label,
  popoverSurface,
} from '../shared'

const cell = [
  'inline-flex w-full min-w-(--ds-date-picker-cell-size) h-(--ds-date-picker-cell-size) cursor-pointer items-center justify-center rounded-(--ds-date-picker-cell-radius)',
  'text-caption text-fg tabular-nums outline-none transition-control',
  'hover:bg-neutral-subtle data-focus:focus-ring-inset',
  'data-today:font-semibold data-today:text-accent-fg',
  'data-in-range:rounded-none data-in-range:bg-(--ds-date-picker-cell-bg-range)',
  'data-selected:inset-ring data-selected:inset-ring-(--ds-date-picker-cell-border-selected) data-selected:bg-(--ds-date-picker-cell-bg-selected) data-selected:text-(--ds-date-picker-cell-fg-selected) data-selected:hover:bg-(--ds-date-picker-cell-bg-selected)',
  'data-range-start:rounded-(--ds-date-picker-cell-radius) data-range-end:rounded-(--ds-date-picker-cell-radius)',
  'data-outside-range:text-fg-subtle',
  'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled data-disabled:hover:bg-transparent',
  'data-unavailable:line-through',
].join(' ')

export const datePicker = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    clearTrigger: inputAddon,
    content: `${popoverSurface} gap-sm p-(--ds-popover-padding)`,
    control: '',
    input: bareInput,
    label,
    monthSelect: input({ size: 'sm' }),
    nextTrigger: iconTrigger,
    positioner: '',
    presetTrigger: button({ variant: 'ghost', tone: 'neutral', size: 'sm' }),
    prevTrigger: iconTrigger,
    rangeText: 'text-action-md text-fg',
    table: 'w-full border-separate border-spacing-y-3xs',
    tableBody: '',
    tableCell: 'p-0 text-center',
    tableCellTrigger: cell,
    tableHead: '',
    tableHeader: 'pb-2xs text-label-sm text-fg-muted',
    tableRow: '',
    trigger: inputAddon,
    valueText: 'text-body-sm text-fg',
    view: 'flex flex-col gap-sm',
    viewControl: 'flex items-center justify-between gap-sm',
    viewTrigger: button({ variant: 'ghost', tone: 'neutral', size: 'sm' }),
    weekNumberCell: 'text-caption text-fg-subtle',
    weekNumberHeaderCell: 'text-caption text-fg-subtle',
    yearSelect: input({ size: 'sm' }),
  },
  variants: {
    size: {
      sm: { control: input({ size: 'sm' }) },
      md: { control: input({ size: 'md' }) },
      lg: { control: input({ size: 'lg' }) },
    },
  },
  defaultVariants: { size: 'md' },
})
