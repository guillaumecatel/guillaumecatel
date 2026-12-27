/**
 * Style recipes shared by the components, so every button-like trigger, field,
 * floating surface or option looks and behaves the same.
 *
 * They only use design tokens: semantic Tailwind utilities (`bg-surface-raised`,
 * `text-fg-muted`…) and component tokens (`h-(--ds-button-height-md)`). They are
 * exported for applications building their own components.
 */
import { tv, type VariantProps } from 'tailwind-variants/lite'

/** Keyboard focus indicator (`focus-ring` is defined by the design tokens). */
export const focusRing = 'outline-none focus-visible:focus-ring'

/**
 * Disabled state of a control (button, field, checkbox, switch, slider): the
 * whole control fades, whatever its variant or tone, and its label beside it
 * turns muted (`labelBase`). A disabled option inside a list, a tree, a set of
 * tabs or a calendar uses `fg-disabled` instead, so the rest of the list keeps
 * its contrast.
 */
export const disabled =
  'disabled:cursor-not-allowed disabled:opacity-(--ds-opacity-disabled) data-disabled:cursor-not-allowed data-disabled:opacity-(--ds-opacity-disabled)'

// ---------------------------------------------------------------- Button

export const button = tv({
  base: [
    'inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none',
    // The border keeps every variant the same size; only `outline` colors it.
    'rounded-(--ds-button-radius) border-(length:--ds-button-border-width)',
    'transition-control target-min',
    focusRing,
    disabled,
    'aria-disabled:cursor-not-allowed aria-disabled:opacity-(--ds-opacity-disabled)',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    // A toggle turned on by the user pops its icon (only while focused, so
    // the toggles already on do not pop when the page loads).
    'aria-pressed:focus:[&_svg]:animate-pop',
  ],
  variants: {
    variant: {
      solid: 'border-transparent',
      outline: '',
      subtle: 'border-transparent',
      ghost: 'border-transparent',
    },
    tone: {
      /** The ink of the theme (`color.action.*`). */
      action: '',
      neutral: '',
      danger: '',
    },
    size: {
      sm: 'h-(--ds-button-height-sm) gap-(--ds-button-gap-sm) text-action-sm [&_svg]:size-(--ds-button-icon-size-sm)',
      md: 'h-(--ds-button-height-md) gap-(--ds-button-gap-md) text-action-md [&_svg]:size-(--ds-button-icon-size-md)',
      lg: 'h-(--ds-button-height-lg) gap-(--ds-button-gap-lg) text-action-lg [&_svg]:size-(--ds-button-icon-size-lg)',
    },
    /** `corner`: pinned to the top end corner of its surface (close buttons). */
    placement: {
      inline: 'relative',
      corner: 'absolute top-sm end-sm',
    },
    /** Square button holding a single icon: give it an `aria-label`. */
    iconOnly: {
      true: 'aspect-square px-0',
      false: '',
    },
  },
  compoundVariants: [
    { iconOnly: false, size: 'sm', class: 'px-(--ds-button-padding-x-sm)' },
    { iconOnly: false, size: 'md', class: 'px-(--ds-button-padding-x-md)' },
    { iconOnly: false, size: 'lg', class: 'px-(--ds-button-padding-x-lg)' },

    {
      variant: 'solid',
      tone: 'action',
      class:
        'bg-action-solid text-action-on-solid hover:bg-action-solid-hover active:bg-action-solid-active',
    },
    {
      variant: 'solid',
      tone: 'neutral',
      class:
        'bg-neutral-solid text-neutral-on-solid hover:bg-neutral-solid-hover active:bg-neutral-solid-active',
    },
    {
      variant: 'solid',
      tone: 'danger',
      class:
        'bg-danger-solid text-danger-on-solid hover:bg-danger-solid-hover active:bg-danger-solid-active',
    },

    {
      variant: 'outline',
      tone: 'action',
      class:
        'border-action-border bg-transparent text-action-fg hover:bg-action-subtle active:bg-action-subtle-hover',
    },
    {
      variant: 'outline',
      tone: 'neutral',
      class:
        'border-control-border bg-control-bg text-fg hover:bg-control-bg-hover active:bg-neutral-subtle-hover',
    },
    {
      variant: 'outline',
      tone: 'danger',
      class:
        'border-danger-border bg-transparent text-danger-fg hover:bg-danger-subtle active:bg-danger-subtle-hover',
    },

    {
      variant: 'subtle',
      tone: 'action',
      class: 'bg-action-subtle text-action-fg hover:bg-action-subtle-hover',
    },
    // An icon alone has its own color: the theme may tint it.
    {
      variant: 'subtle',
      tone: 'neutral',
      iconOnly: false,
      class: 'bg-neutral-subtle text-fg hover:bg-neutral-subtle-hover',
    },
    {
      variant: 'subtle',
      tone: 'neutral',
      iconOnly: true,
      class: 'bg-neutral-subtle text-fg-icon hover:bg-neutral-subtle-hover',
    },
    {
      variant: 'subtle',
      tone: 'danger',
      class: 'bg-danger-subtle text-danger-fg hover:bg-danger-subtle-hover',
    },

    {
      variant: 'ghost',
      tone: 'action',
      class:
        'bg-transparent text-action-fg hover:bg-action-subtle active:bg-action-subtle-hover',
    },
    {
      variant: 'ghost',
      tone: 'neutral',
      iconOnly: false,
      class:
        'bg-transparent text-fg hover:bg-neutral-subtle active:bg-neutral-subtle-hover',
    },
    {
      variant: 'ghost',
      tone: 'neutral',
      iconOnly: true,
      class:
        'bg-transparent text-fg-icon hover:bg-neutral-subtle active:bg-neutral-subtle-hover',
    },
    {
      variant: 'ghost',
      tone: 'danger',
      class:
        'bg-transparent text-danger-fg hover:bg-danger-subtle active:bg-danger-subtle-hover',
    },
  ],
  defaultVariants: {
    variant: 'solid',
    tone: 'action',
    size: 'md',
    placement: 'inline',
    iconOnly: false,
  },
})

export type ButtonVariants = VariantProps<typeof button>

/** Secondary trigger of a component (dialog trigger, popover trigger…). */
export const trigger = button({ variant: 'outline', tone: 'neutral' })

/** Discreet icon trigger (close buttons, carousel arrows…). */
export const iconTrigger = button({
  variant: 'ghost',
  tone: 'neutral',
  size: 'sm',
  iconOnly: true,
})

// ---------------------------------------------------------------- Inputs

/** Base of the field box, without geometry. */
export const inputBase = [
  'flex min-w-0 items-center rounded-(--ds-input-radius) border-(length:--ds-input-border-width) text-fg',
  'transition-control outline-none',
  'placeholder:text-control-placeholder',
  // A search field clears through its own button: not the browser's, off the tokens.
  '[&::-webkit-search-cancel-button]:hidden',
  'focus-visible:focus-ring-inset has-[input:focus-visible]:focus-ring-inset',
  'aria-invalid:border-danger-solid data-invalid:border-danger-solid',
  disabled,
  // `:read-only` matches every element that is not editable, a `<div>` box
  // too: only an input, or a box holding a read-only input, is read-only.
  '[&:is(input):read-only]:bg-bg-subtle has-[input:read-only]:bg-bg-subtle data-readonly:bg-bg-subtle',
].join(' ')

/** Field box: an `<input>`, a select trigger, or a control wrapping an input. */
export const input = tv({
  base: `${inputBase} w-full`,
  variants: {
    /**
     * `outline`: the bordered box of a form. `subtle`: a tinted box without a
     * visible border (the `input.subtle.*` tokens), for a field that should
     * stay quiet, as the search of a header; high contrast keeps its edge.
     */
    variant: {
      outline:
        'border-control-border bg-control-bg hover:border-control-border-hover',
      subtle:
        'border-(--ds-input-subtle-border) bg-(--ds-input-subtle-bg) hover:bg-(--ds-input-subtle-bg-hover)',
    },
    size: {
      sm: 'gap-(--ds-input-gap-sm) px-(--ds-input-padding-x-sm) text-body-sm',
      md: 'gap-(--ds-input-gap-md) px-(--ds-input-padding-x-md) text-body-md',
      lg: 'gap-(--ds-input-gap-lg) px-(--ds-input-padding-x-lg) text-body-md',
    },
    /** `auto` lets the box grow and wrap its content (tags input). */
    height: {
      fixed: '',
      auto: 'flex-wrap py-2xs',
    },
  },
  compoundVariants: [
    { height: 'fixed', size: 'sm', class: 'h-(--ds-input-height-sm)' },
    { height: 'fixed', size: 'md', class: 'h-(--ds-input-height-md)' },
    { height: 'fixed', size: 'lg', class: 'h-(--ds-input-height-lg)' },
    { height: 'auto', size: 'sm', class: 'min-h-(--ds-input-height-sm)' },
    { height: 'auto', size: 'md', class: 'min-h-(--ds-input-height-md)' },
    { height: 'auto', size: 'lg', class: 'min-h-(--ds-input-height-lg)' },
  ],
  defaultVariants: { variant: 'outline', size: 'md', height: 'fixed' },
})

export type InputVariants = VariantProps<typeof input>

/** `<input>` inside a field box: the box draws the border and focus. */
export const bareInput =
  'h-full min-w-0 flex-1 bg-transparent text-inherit outline-none placeholder:text-control-placeholder disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:hidden'

/** Multi-line text area. */
export const textarea = tv({
  base: [
    'block w-full min-h-(--ds-input-textarea-min-height) rounded-(--ds-input-multiline-radius) border-(length:--ds-input-border-width) border-control-border bg-control-bg text-fg',
    'transition-control outline-none placeholder:text-control-placeholder hover:border-control-border-hover focus-visible:focus-ring-inset',
    'aria-invalid:border-danger-solid data-invalid:border-danger-solid',
    disabled,
  ],
  variants: {
    size: {
      sm: 'px-(--ds-input-padding-x-sm) py-xs text-body-sm',
      md: 'px-(--ds-input-padding-x-md) py-sm text-body-md',
      lg: 'px-(--ds-input-padding-x-lg) py-md text-body-md',
    },
  },
  defaultVariants: { size: 'md' },
})

/** Trigger inside a field box (clear button, chevron, stepper…). */
export const inputAddon =
  'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control text-fg-muted outline-none transition-control hover:text-fg focus-visible:focus-ring disabled:cursor-not-allowed disabled:not-in-data-disabled:opacity-(--ds-opacity-disabled) [&_svg]:size-icon-sm'

// ---------------------------------------------------------------- Field texts

/** Disabled labels stay at 4.5:1: assistive checks cannot tell they belong to a disabled control. */
export const labelBase = 'text-fg data-disabled:text-fg-muted select-none'

/** Label of a field, in the style of the label of a checkbox or a switch. */
export const label = `text-action-md ${labelBase}`

export const helperText = 'text-body-sm text-fg-muted'

export const errorText = 'text-body-sm text-danger-fg'

export const requiredIndicator = 'text-danger-fg ms-3xs'

// ---------------------------------------------------------------- Surfaces

/** Floating surface positioned next to a trigger. */
export const popoverSurface = [
  'z-(--ds-z-popover) flex flex-col rounded-(--ds-popover-radius) border border-border bg-surface-raised text-fg shadow-(--ds-popover-shadow) outline-none',
  'data-[state=open]:animate-enter data-[state=closed]:animate-exit',
].join(' ')

/** Floating list of options (menu, select, combobox, listbox). */
export const listContent = `${popoverSurface} min-w-(--reference-width) max-h-(--available-height) overflow-y-auto p-(--ds-popover-list-padding)`

/** Option of a list. */
export const listItem = [
  'relative flex w-full cursor-pointer select-none items-center gap-(--ds-list-item-gap) min-h-(--ds-list-item-height) px-(--ds-list-item-padding-x) py-(--ds-list-item-padding-y) rounded-(--ds-list-item-radius)',
  'text-body-sm text-fg outline-none transition-control [&_svg]:size-icon-sm [&_svg]:shrink-0',
  'data-highlighted:bg-neutral-subtle',
  'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled',
].join(' ')

export const listItemGroupLabel =
  'px-(--ds-list-item-padding-x) py-2xs text-label-sm text-fg-muted'

export const listItemIndicator =
  'ms-auto inline-flex items-center text-accent-fg [&_svg]:size-icon-sm'

/** Arrow of a floating surface (Ark UI sizes it with `--arrow-size`). */
export const arrow =
  '[--arrow-size:var(--ds-space-sm)] [--arrow-background:var(--ds-color-surface-raised)]'

export const arrowTip = 'border-t border-l border-border'

/** Dimmed layer behind modal surfaces. */
export const backdrop =
  'fixed inset-0 z-(--ds-z-overlay) bg-backdrop data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out'

/** Heading of a surface. */
export const surfaceTitle = 'text-heading-sm text-fg'

export const surfaceDescription = 'text-body-sm text-fg-muted'

/** Close button in the corner of a surface. */
export const closeTrigger = button({
  variant: 'ghost',
  tone: 'neutral',
  size: 'sm',
  placement: 'corner',
})
