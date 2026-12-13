---
"@guillaumecatel/svelte": minor
"@guillaumecatel/design-tokens": minor
---

Add two compound components to read and write messages:

- `Comment` (`@guillaumecatel/svelte/components/comment`): threads of comments
  with nested replies. Each comment is an `article` named by its author, in
  nested lists; a `Composer` sends with Ctrl or ⌘ + Enter.
- `Chat` (`@guillaumecatel/svelte/components/chat`): instant messaging. The
  messages sit in a `log` live region that follows new ones, grouped by
  sender (`incoming`, `outgoing`), with day separators, a typing indicator and
  a `Composer` that sends with Enter.

Their tokens are `comment.*` and `chat.*`; `animate-typing` animates the
dots of the typing indicator.
