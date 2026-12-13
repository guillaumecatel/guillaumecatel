import { tv } from 'tailwind-variants/lite'

import {
  bareInput,
  input,
  inputAddon,
  label,
  listContent,
  listItem,
  listItemGroupLabel,
  listItemIndicator,
} from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    clearTrigger: inputAddon,
    content: listContent,
    control: '',
    empty: 'px-(--ds-list-item-padding-x) py-sm text-body-sm text-fg-muted',
    input: bareInput,
    item: `${listItem} data-[state=checked]:text-action-fg`,
    itemGroup: 'flex flex-col',
    itemGroupLabel: listItemGroupLabel,
    itemIndicator: listItemIndicator,
    itemText: 'flex-1 truncate',
    label,
    list: '',
    positioner: '',
    trigger: `${inputAddon} data-[state=open]:rotate-180`,
  },
  variants: {
    size: { sm: {}, md: {}, lg: {} },
    /** The box of the field: `outline`, or `subtle` (tinted, no border). */
    variant: { outline: {}, subtle: {} },
  },
  // The field box depends on both: one `input` recipe per size and variant.
  compoundVariants: (['sm', 'md', 'lg'] as const).flatMap((size) =>
    (['outline', 'subtle'] as const).map((variant) => ({
      size,
      variant,
      class: { control: input({ size, variant }) },
    })),
  ),
  defaultVariants: { size: 'md', variant: 'outline' },
})
