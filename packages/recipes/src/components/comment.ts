import { tv } from 'tailwind-variants/lite'

/**
 * A thread of comments: each comment is an `article` (its author names it),
 * next to its avatar, with its header, body and actions; its replies nest in
 * it, tied by a line. Lists of comments are `ul`s, so a screen reader tells
 * how many comments and replies there are, and how deep each one is.
 */
export const comment = tv({
  slots: {
    thread: 'flex list-none flex-col gap-(--ds-comment-thread-gap) p-0',
    item: 'list-none',
    root: 'flex gap-(--ds-comment-gap) rounded-(--ds-comment-radius) scroll-mt-lg',
    avatar: 'shrink-0',
    content: 'flex min-w-0 flex-1 flex-col gap-(--ds-comment-content-gap)',
    header: 'flex flex-wrap items-baseline gap-x-xs gap-y-3xs',
    author: 'text-label-md text-fg',
    time: 'text-body-sm text-fg-muted',
    body: 'text-body-md text-pretty break-words text-fg [&_p+p]:mt-xs',
    actions: 'flex flex-wrap items-center gap-2xs',
    replies: [
      'mt-xs flex list-none flex-col gap-(--ds-comment-thread-gap) p-0',
      'border-s-(length:--ds-comment-line-width) border-(--ds-comment-line-color) ps-(--ds-comment-indent)',
    ],
    composer: 'flex flex-col gap-xs',
    composerActions: 'flex flex-wrap items-center justify-end gap-xs',
  },
  variants: {
    /** A comment set apart: the target of a link, a reply just posted. */
    highlighted: {
      true: {
        root: '-m-xs bg-(--ds-comment-highlight) p-xs',
      },
    },
  },
  defaultVariants: { highlighted: false },
})
