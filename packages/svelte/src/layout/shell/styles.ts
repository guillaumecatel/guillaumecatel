import { tv } from 'tailwind-variants/lite'

import { focusRing } from '../../recipes'

/**
 * Frame of an application, the height of the viewport: a header, a body and
 * a footer (a player, a status bar, a tab bar) that stays in view. The body
 * holds sidebars at the start and at the end, and a `Content` column: the
 * `Main` area above a bottom `Panel`. Each one scrolls on its own; the
 * sidebars and the panel can be resized.
 *
 * A sidebar is a container named `sidebar`: once narrowed to icons (below
 * `@xs`), `Label` hides its text visually and `Expanded` hides its content.
 * Each part resolves its own slot, so the parts also work in an Astro page.
 */
export const styles = tv({
  slots: {
    // In an installed app that covers the screen (`viewport-fit=cover`),
    // the frame clears the notch, the status bar and the home indicator:
    // the root at the top and the sides, the footer at the bottom. A header
    // takes the top room back, so its background runs under the status bar.
    // Under a status bar, a little more room (`space.xs`): content right at
    // its edge looks cramped. Without one (a browser tab), nothing is added.
    root: 'flex h-dvh flex-col bg-bg-canvas pt-[calc(env(safe-area-inset-top)+min(env(safe-area-inset-top),var(--ds-space-xs)))] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] text-fg',
    header:
      'shrink-0 border-b border-border bg-surface -mt-[calc(env(safe-area-inset-top)+min(env(safe-area-inset-top),var(--ds-space-xs)))] pt-[calc(env(safe-area-inset-top)+min(env(safe-area-inset-top),var(--ds-space-xs)))]',
    body: 'flex min-h-0 flex-1',
    // The width is the token, or the size the user resized it to. It sizes
    // the content, its border aside (`box-content`): at `minSize` (16rem,
    // the `xs` container query), `Label` and `Expanded` still show.
    sidebar:
      'group/sidebar @container/sidebar relative box-content shrink-0 border-border bg-bg-frame',
    sidebarScroll: 'min-h-0 min-w-0 flex-1 overflow-y-auto',
    content: 'flex min-h-0 min-w-0 flex-1 flex-col',
    panel:
      'relative flex h-[var(--shell-panel-size,var(--ds-shell-panel-height))] shrink-0 border-t border-border',
    panelScroll:
      'isolate min-h-0 min-w-0 flex-1 overflow-auto outline-none focus-visible:focus-ring-inset',
    // A thin hit area astride the border; its line shows on hover and focus.
    resizeHandle: [
      'absolute z-(--ds-z-raised) touch-none select-none',
      'after:absolute after:bg-transparent after:transition-control',
      'hover:after:bg-border-strong data-dragging:after:bg-accent-edge',
      focusRing,
    ],
    label: '@max-xs/sidebar:sr-only',
    expanded: 'contents @max-xs/sidebar:hidden',
    // `isolate`: what sticks in the page (a header, `z-sticky`) stays above
    // the page only, never above the frame's resize handles.
    main: 'isolate min-h-0 min-w-0 flex-1 overflow-y-auto',
    footer: 'shrink-0 pb-[env(safe-area-inset-bottom)]',
  },
  variants: {
    /** Side of a sidebar: its border and its width follow. */
    side: {
      start: {
        sidebar:
          'w-[var(--shell-sidebar-size,var(--ds-shell-sidebar-width))] border-e',
      },
      end: {
        sidebar:
          'w-[var(--shell-sidebar-end-size,var(--ds-shell-sidebar-end-width))] border-s',
      },
    },
    /** Breakpoint below which a sidebar hides (`none`: always shown). */
    hideBelow: {
      none: { sidebar: 'flex' },
      sm: { sidebar: 'hidden sm:flex' },
      md: { sidebar: 'hidden md:flex' },
      lg: { sidebar: 'hidden lg:flex' },
      xl: { sidebar: 'hidden xl:flex' },
    },
    /**
     * The footer fills the frame, over the header and the body: a player
     * opened in full. Make the parts it covers `inert`.
     */
    expanded: {
      true: {
        footer:
          'fixed inset-0 z-(--ds-z-overlay) flex flex-col overflow-y-auto bg-bg-canvas pt-[calc(env(safe-area-inset-top)+min(env(safe-area-inset-top),var(--ds-space-xs)))] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]',
      },
      // Under the home indicator, the surface of a player or a tab bar.
      false: { footer: 'bg-bg-bar' },
    },
    /** Edge of its part the resize handle sits on. */
    edge: {
      start: {
        resizeHandle:
          'inset-y-0 -start-2xs w-xs cursor-col-resize after:inset-y-0 after:start-1/2 after:w-(--ds-separator-thickness)',
      },
      end: {
        resizeHandle:
          'inset-y-0 -end-2xs w-xs cursor-col-resize after:inset-y-0 after:start-1/2 after:w-(--ds-separator-thickness)',
      },
      top: {
        resizeHandle:
          'inset-x-0 -top-2xs h-xs cursor-row-resize after:inset-x-0 after:top-1/2 after:h-(--ds-separator-thickness)',
      },
    },
  },
  defaultVariants: { side: 'start', hideBelow: 'lg', edge: 'end' },
})

export type Breakpoint = 'sm' | 'md' | 'lg' | 'xl'
