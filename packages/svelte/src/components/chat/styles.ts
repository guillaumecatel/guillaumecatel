import { tv } from 'tailwind-variants/lite'

/**
 * A conversation: a header, the log of the messages, grouped by sender, and
 * the composer. Incoming messages sit at the start, next to the avatar of
 * their sender; outgoing ones at the end, in the accent color.
 */
export const styles = tv({
  slots: {
    root: 'flex min-h-0 flex-col',
    header:
      'flex items-center gap-sm border-b border-border p-(--ds-chat-padding)',
    log: [
      'flex min-h-0 flex-1 flex-col gap-(--ds-chat-gap) overflow-y-auto overscroll-contain p-(--ds-chat-padding)',
      'outline-none focus-visible:focus-ring-inset',
    ],
    separator: [
      'flex items-center gap-sm text-label-sm text-fg-muted',
      'before:flex-1 before:border-t before:border-border after:flex-1 after:border-t after:border-border',
    ],
    group: 'flex items-end gap-xs',
    avatar: 'shrink-0',
    content: 'flex min-w-0 flex-col gap-(--ds-chat-message-gap)',
    sender: 'px-(--ds-chat-bubble-padding-x) text-label-sm text-fg-muted',
    message: [
      'w-fit max-w-[min(var(--ds-chat-bubble-max-width),100%)] rounded-(--ds-chat-bubble-radius)',
      'px-(--ds-chat-bubble-padding-x) py-(--ds-chat-bubble-padding-y) text-body-md break-words whitespace-pre-wrap',
    ],
    meta: 'flex items-center gap-2xs px-(--ds-chat-bubble-padding-x) text-body-sm text-fg-muted',
    time: '',
    typing: 'flex items-end gap-xs text-body-sm text-fg-muted',
    typingDots: [
      'flex h-(--ds-size-icon-lg) items-center gap-3xs rounded-(--ds-chat-bubble-radius) px-(--ds-chat-bubble-padding-x)',
      'bg-(--ds-chat-bubble-incoming-bg)',
    ],
    typingDot:
      'size-2xs rounded-full bg-(--ds-chat-typing-dot) animate-typing reduced-motion:animate-none',
    composer:
      'flex items-end gap-xs border-t border-border p-(--ds-chat-padding)',
  },
  variants: {
    /**
     * `incoming`: from someone else, at the start. `outgoing`: from the
     * user, at the end. The bubbles of a group get a small corner on the side
     * of their sender, but the outer ones.
     */
    side: {
      incoming: {
        content:
          'items-start [&>[data-message]:has(+[data-message])]:rounded-es-(--ds-chat-bubble-tail-radius) [&>[data-message]+[data-message]]:rounded-ss-(--ds-chat-bubble-tail-radius)',
        message:
          'bg-(--ds-chat-bubble-incoming-bg) text-(--ds-chat-bubble-incoming-fg)',
      },
      outgoing: {
        group: 'flex-row-reverse',
        content:
          'items-end [&>[data-message]:has(+[data-message])]:rounded-ee-(--ds-chat-bubble-tail-radius) [&>[data-message]+[data-message]]:rounded-se-(--ds-chat-bubble-tail-radius)',
        message:
          'bg-(--ds-chat-bubble-outgoing-bg) text-(--ds-chat-bubble-outgoing-fg)',
        meta: 'justify-end',
      },
    },
  },
  defaultVariants: { side: 'incoming' },
})

export type Side = 'incoming' | 'outgoing'
