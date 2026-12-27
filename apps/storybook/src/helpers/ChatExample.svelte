<script lang="ts">
  import ArrowDownIcon from '@lucide/svelte/icons/arrow-down'
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis'
  import PaperclipIcon from '@lucide/svelte/icons/paperclip'
  import SendIcon from '@lucide/svelte/icons/send'

  import * as Avatar from '@guillaumecatel/svelte/components/avatar'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Chat from '@guillaumecatel/svelte/components/chat'
  import * as Textarea from '@guillaumecatel/svelte/components/textarea'
  import * as VisuallyHidden from '@guillaumecatel/svelte/utilities/visually-hidden'

  import { m } from '../translations/messages.js'

  interface Props {
    /** Shows that Mira is typing. */
    typing?: boolean
    /** When a message is sent: the current time by default. */
    now?: () => Date
  }

  let { typing = true, now = () => new Date() }: Props = $props()

  /** A day separator, or the consecutive messages of one sender. */
  type Item =
    | { kind: 'separator'; id: string; label: string }
    | {
        kind: 'group'
        id: string
        side: Chat.Side
        messages: string[]
        datetime: string
        time: string
        status?: string
      }

  // State of the example, kept in a component: a story snippet cannot hold it.
  let items = $state<Item[]>([
    { kind: 'separator', id: 's1', label: m.chat_yesterday() },
    {
      kind: 'group',
      id: 'g1',
      side: 'incoming',
      messages: [m.chat_message_1(), m.chat_message_2()],
      datetime: '2026-12-06T21:04:00',
      time: m.chat_time_1(),
    },
    {
      kind: 'group',
      id: 'g2',
      side: 'outgoing',
      messages: [m.chat_message_3(), m.chat_message_4()],
      datetime: '2026-12-06T21:06:00',
      time: m.chat_time_2(),
      status: m.chat_read(),
    },
    { kind: 'separator', id: 's2', label: m.chat_today() },
    {
      kind: 'group',
      id: 'g3',
      side: 'incoming',
      messages: [m.chat_message_5()],
      datetime: '2026-12-07T09:15:00',
      time: m.chat_time_3(),
    },
  ])

  let draft = $state('')
  let atEnd = $state(true)
  let log = $state<ReturnType<typeof Chat.Log> | null>(null)
  let created = 0

  function send(event: SubmitEvent) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    const date = now()
    const time = date.toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    })
    const last = items.at(-1)
    if (last?.kind === 'group' && last.side === 'outgoing') {
      last.messages.push(text)
      last.time = time
      last.status = m.chat_sent()
    } else {
      items.push({
        kind: 'group',
        id: `new-${++created}`,
        side: 'outgoing',
        messages: [text],
        datetime: date.toISOString(),
        time,
        status: m.chat_sent(),
      })
    }
    draft = ''
  }
</script>

{#snippet avatar()}
  <Avatar.Root
    size="sm"
    aria-hidden="true"
  >
    <Avatar.Fallback>{m.chat_initials()}</Avatar.Fallback>
  </Avatar.Root>
{/snippet}

<Chat.Root
  as="section"
  aria-label={m.chat_label()}
  class="relative h-[32rem] max-w-layout-sm overflow-hidden rounded-surface border border-border bg-surface"
>
  <Chat.Header>
    {@render avatar()}
    <div class="flex min-w-0 flex-1 flex-col">
      <h2 class="text-label-md text-fg">{m.chat_name()}</h2>
      <p class="text-body-sm text-fg-muted">{m.chat_presence()}</p>
    </div>
    <Button.Root
      iconOnly
      variant="ghost"
      tone="neutral"
      aria-label={m.chat_more()}
      ><EllipsisIcon /></Button.Root
    >
  </Chat.Header>

  <Chat.Log
    bind:this={log}
    bind:atEnd
    aria-label={m.chat_log_label()}
  >
    {#each items as item (item.id)}
      {#if item.kind === 'separator'}
        <Chat.Separator>{item.label}</Chat.Separator>
      {:else}
        <Chat.Group side={item.side}>
          {#if item.side === 'incoming'}
            <Chat.Avatar>{@render avatar()}</Chat.Avatar>
          {/if}
          <Chat.Content>
            {#if item.side === 'incoming'}
              <Chat.Sender>{m.chat_name()}</Chat.Sender>
            {:else}
              <VisuallyHidden.Root>{m.chat_you()}</VisuallyHidden.Root>
            {/if}
            {#each item.messages as text, index (index)}
              <Chat.Message>{text}</Chat.Message>
            {/each}
            <Chat.Meta>
              <Chat.Time datetime={item.datetime}>{item.time}</Chat.Time>
              {#if item.status}
                <span aria-hidden="true">·</span>
                <span>{item.status}</span>
              {/if}
            </Chat.Meta>
          </Chat.Content>
        </Chat.Group>
      {/if}
    {/each}
    {#if typing}
      <Chat.Typing>{m.chat_typing({ name: m.chat_name() })}</Chat.Typing>
    {/if}
  </Chat.Log>

  {#if !atEnd}
    <div
      class="pointer-events-none absolute inset-x-0 bottom-4xl flex justify-center"
    >
      <Button.Root
        size="sm"
        tone="neutral"
        class="pointer-events-auto shadow-md"
        onclick={() => log?.scrollToEnd()}
        ><ArrowDownIcon />{m.chat_new_messages()}</Button.Root
      >
    </div>
  {/if}

  <Chat.Composer
    aria-label={m.chat_compose_label()}
    onsubmit={send}
  >
    <Button.Root
      iconOnly
      variant="ghost"
      tone="neutral"
      aria-label={m.chat_attach()}
      ><PaperclipIcon /></Button.Root
    >
    <Textarea.Root
      bind:value={draft}
      rows={1}
      size="sm"
      aria-label={m.chat_compose_label()}
      placeholder={m.chat_placeholder()}
      class="min-h-0 resize-none field-sizing-content max-h-[8lh]"
    />
    <Button.Root
      type="submit"
      iconOnly
      aria-label={m.chat_send()}
      disabled={!draft.trim()}
      ><SendIcon /></Button.Root
    >
  </Chat.Composer>
</Chat.Root>
