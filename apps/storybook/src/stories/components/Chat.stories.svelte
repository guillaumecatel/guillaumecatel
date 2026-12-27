<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, userEvent, waitFor, within } from 'storybook/test'

  import * as Chat from '@guillaumecatel/svelte/components/chat'

  import ChatExample from '../../helpers/ChatExample.svelte'
  import chatSource from '../../helpers/ChatExample.svelte?raw'
  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Components/Chat',
    component: Chat.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Instant messaging. A `Root` holds a `Header`, the `Log` and the `Composer`. The `Log` is a `log` live region, so screen readers announce new messages; it scrolls from the keyboard and follows new messages while it is at its end (`bind:atEnd`, `scrollToEnd()`). Consecutive messages of a sender form a `Group` (`side`: `incoming` at the start, `outgoing` at the end) with an `Avatar` and a `Content`: `Sender`, `Message` bubbles and `Meta` (`Time`, status). `Separator` marks the days, `Typing` shows that someone writes (still with reduced motion). In the `Composer`, Enter sends and Shift + Enter breaks the line.',
        },
      },
    },
    tags: ['autodocs', 'visual'],
  })

  /**
   * The stories render a demo component, which holds the state of the
   * example: "Show code" shows its source, the whole composition.
   */
  const fullSource = {
    docs: { source: { code: chatSource, language: 'svelte' } },
  }

  /** A fixed time, minutes after the last message: screenshots show it. */
  const now = () => new Date('2026-12-07T09:20:00')
</script>

<Story
  name="Conversation"
  parameters={fullSource}
  play={async ({ canvas }) => {
    const log = canvas.getByRole('log', { name: m.chat_log_label() })
    await expect(within(log).getByText(m.chat_message_1())).toBeVisible()
    await expect(
      canvas.getByRole('status', {
        name: '',
      }),
    ).toHaveTextContent(m.chat_typing({ name: m.chat_name() }))

    // Enter sends the message; the log follows it.
    const field = canvas.getByRole('textbox', { name: m.chat_compose_label() })
    await userEvent.type(field, m.chat_new_text())
    await userEvent.keyboard('{Enter}')
    const sent = within(log).getByText(m.chat_new_text())
    await expect(sent).toBeVisible()
    await expect(field).toHaveValue('')
    const distanceToEnd = () =>
      log.scrollHeight - log.scrollTop - log.clientHeight
    await waitFor(() => expect(distanceToEnd()).toBeLessThan(2))

    // Scrolling up to read stays up, while the typing indicator animates.
    log.scrollTop = 0
    const jump = await canvas.findByRole('button', {
      name: m.chat_new_messages(),
    })
    await new Promise((resolve) => setTimeout(resolve, 300))
    await expect(log.scrollTop).toBe(0)

    // The button brings the last messages back.
    await userEvent.click(jump)
    await waitFor(() => expect(distanceToEnd()).toBeLessThan(2))
  }}
>
  {#snippet template()}
    <ChatExample {now} />
  {/snippet}
</Story>

<Story
  name="Without typing"
  parameters={fullSource}
  tags={['!autodocs']}
>
  {#snippet template()}
    <ChatExample
      typing={false}
      {now}
    />
  {/snippet}
</Story>
