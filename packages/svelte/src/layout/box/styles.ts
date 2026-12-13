import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: 'min-w-0',
  variants: {
    /** Background, from the page canvas to sunken wells. */
    surface: {
      none: '',
      canvas: 'bg-bg-canvas text-fg',
      default: 'bg-surface text-fg',
      raised: 'bg-surface-raised text-fg',
      sunken: 'bg-surface-sunken text-fg',
    },
    /** Hairline border, on every side or on some of them. */
    border: {
      none: '',
      all: 'border border-border',
      top: 'border-t border-border',
      bottom: 'border-b border-border',
      start: 'border-s border-border',
      end: 'border-e border-border',
      x: 'border-x border-border',
      y: 'border-y border-border',
    },
    /**
     * Makes the box a container: its descendants adapt to its width with the
     * `@xs:`…`@xl:` variants (`container-query.*` tokens).
     */
    container: {
      true: '@container',
      false: '',
    },
    /**
     * Takes the room left in a row or a column (`Inline`, `Stack`): a search
     * field between buttons.
     */
    grow: {
      true: 'min-w-0 flex-1',
      false: '',
    },
  },
  defaultVariants: {
    surface: 'none',
    border: 'none',
    container: false,
    grow: false,
  },
})
