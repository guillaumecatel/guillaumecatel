import { tv } from 'tailwind-variants/lite'

/**
 * Data table. Each part resolves its own slot, without context, so the parts
 * also work in an Astro page.
 */
export const styles = tv({
  slots: {
    // Separate borders, so `spaced` can set the rows apart.
    root: 'w-full border-separate border-spacing-0 text-body-sm text-fg',
    caption: 'text-start text-caption text-fg-muted',
    header: '',
    body: '',
    // Positioned, so an overlay `Link` in a cell covers the whole row. Its
    // divider is drawn under it (rows of separate borders draw none).
    row: 'relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b after:border-border',
    headerCell: 'p-sm text-overline text-fg-muted',
    cell: 'p-sm',
  },
  variants: {
    /**
     * Sets the rows apart, with their divider in the middle of the space:
     * for interactive rows, whose rounded highlight then leaves a margin
     * above and below the divider. The table does not grow by the space
     * above and below its rows.
     */
    spaced: {
      true: {
        root: '-my-sm border-spacing-y-sm [&_tr]:after:translate-y-2xs',
      },
      false: {},
    },
    /**
     * The caption names the table for assistive technologies only. It is
     * hidden at the bottom with no height, not positioned like `sr-only`:
     * Chrome adds a row space for a positioned caption of a `spaced` table.
     */
    captionHidden: {
      true: { caption: 'h-0 caption-bottom overflow-hidden' },
      false: { caption: 'pb-sm' },
    },
    /**
     * Highlights on hover, and while it holds the keyboard focus (with its
     * focus ring); darker while pressed and when `current`. Give a cell an
     * overlay `Link`, or handle the row's click (keep a button in it for the
     * keyboard). The highlight has rounded corners (`table.row-radius`):
     * a row is not rounded itself, its first and last cells are.
     */
    interactive: {
      true: {
        row: [
          'cursor-pointer *:transition-control',
          '*:first:rounded-s-(--ds-table-row-radius) *:last:rounded-e-(--ds-table-row-radius)',
          '[&_a]:after:rounded-(--ds-table-row-radius)',
        ],
      },
      false: {},
    },
    /**
     * The row is the current one (the open page, the playing track): a
     * darker highlight, that stays on hover.
     */
    current: {
      true: {
        row: '*:bg-neutral-subtle-hover',
      },
      false: {},
    },
    align: {
      start: { headerCell: 'text-start', cell: 'text-start' },
      center: { headerCell: 'text-center', cell: 'text-center' },
      end: { headerCell: 'text-end', cell: 'text-end' },
    },
    /**
     * The column is as narrow as its content (a button, an index), and the
     * other columns share the rest. Set it on its header cell.
     */
    fit: {
      true: {
        headerCell: 'w-0 whitespace-nowrap',
        cell: 'w-0 whitespace-nowrap',
      },
      false: {},
    },
    /**
     * The column shares the room the other columns leave, and its content
     * truncates instead of widening the table past its container: a cell
     * otherwise grows to its whole text. Truncates text, or an `Item` (its
     * title and description truncate). Set it on every cell of the column.
     */
    truncate: {
      true: {
        headerCell: 'max-w-0 overflow-hidden text-ellipsis',
        cell: 'max-w-0 overflow-hidden text-ellipsis',
      },
      false: {},
    },
    /**
     * Tabular data: set in mono (the `code.sm` style), with digits of equal
     * width, so numbers line up in the column.
     */
    numeric: {
      true: { cell: 'text-caption tabular-nums' },
      false: {},
    },
    /** The column shows from this breakpoint up. */
    hideBelow: {
      none: {},
      sm: { headerCell: 'hidden sm:table-cell', cell: 'hidden sm:table-cell' },
      md: { headerCell: 'hidden md:table-cell', cell: 'hidden md:table-cell' },
      lg: { headerCell: 'hidden lg:table-cell', cell: 'hidden lg:table-cell' },
      xl: { headerCell: 'hidden xl:table-cell', cell: 'hidden xl:table-cell' },
      '2xl': {
        headerCell: 'hidden 2xl:table-cell',
        cell: 'hidden 2xl:table-cell',
      },
    },
  },
  compoundVariants: [
    // On one line (`fit` already sets it).
    {
      truncate: true,
      fit: false,
      class: { headerCell: 'whitespace-nowrap', cell: 'whitespace-nowrap' },
    },
    // The highlight of a row that is not the current one.
    {
      interactive: true,
      current: false,
      class: {
        row: 'hover:*:bg-neutral-subtle has-focus-visible:*:bg-neutral-subtle active:*:bg-neutral-subtle-hover',
      },
    },
  ],
  defaultVariants: {
    spaced: false,
    captionHidden: false,
    interactive: false,
    current: false,
    align: 'start',
    fit: false,
    truncate: false,
    numeric: false,
    hideBelow: 'none',
  },
})
