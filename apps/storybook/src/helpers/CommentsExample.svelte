<script lang="ts">
  import HeartIcon from '@lucide/svelte/icons/heart'
  import MessageCircleIcon from '@lucide/svelte/icons/message-circle'
  import { tick } from 'svelte'

  import * as Avatar from '@guillaumecatel/svelte/components/avatar'
  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Comment from '@guillaumecatel/svelte/components/comment'
  import * as Textarea from '@guillaumecatel/svelte/components/textarea'

  import { m } from '../translations/messages.js'

  /** A comment of the example, with its replies. */
  interface Note {
    id: string
    author: string
    initials: string
    datetime: string
    time: string
    body: string
    likes: number
    liked?: boolean
    /** Wrote the post. */
    isAuthor?: boolean
    highlighted?: boolean
    collapsed?: boolean
    replies: Note[]
  }

  // State of the example: a thread, the comment being replied to and the
  // drafts. Kept in a component, as a story snippet cannot hold state.
  let notes = $state<Note[]>([
    {
      id: 'c1',
      author: m.comment_author_oren(),
      initials: m.comment_initials_oren(),
      datetime: '2026-12-07T08:12:00Z',
      time: m.comment_time_hours({ count: 3 }),
      body: m.comment_body_1(),
      likes: 12,
      replies: [
        {
          id: 'c2',
          author: m.comment_author_mira(),
          initials: m.comment_initials_mira(),
          datetime: '2026-12-07T09:02:00Z',
          time: m.comment_time_hours({ count: 2 }),
          body: m.comment_body_2(),
          likes: 8,
          liked: true,
          isAuthor: true,
          replies: [
            {
              id: 'c3',
              author: m.comment_author_ines(),
              initials: m.comment_initials_ines(),
              datetime: '2026-12-07T10:40:00Z',
              time: m.comment_time_minutes({ count: 25 }),
              body: m.comment_body_3(),
              likes: 2,
              replies: [],
            },
          ],
        },
      ],
    },
    {
      id: 'c4',
      author: m.comment_author_ines(),
      initials: m.comment_initials_ines(),
      datetime: '2026-12-07T10:55:00Z',
      time: m.comment_time_minutes({ count: 10 }),
      body: m.comment_body_4(),
      likes: 0,
      replies: [],
    },
  ])

  let draft = $state('')
  let replyingTo = $state<string | null>(null)
  let replyDraft = $state('')
  let replyField = $state<HTMLTextAreaElement | null>(null)
  let created = 0

  const count = (list: Note[]): number =>
    list.reduce((total, note) => total + 1 + count(note.replies), 0)

  const mine = (body: string): Note => ({
    id: `new-${++created}`,
    author: m.comment_you(),
    initials: m.comment_initials_you(),
    datetime: new Date().toISOString(),
    time: m.comment_time_now(),
    body,
    likes: 0,
    highlighted: true,
    replies: [],
  })

  async function openReply(note: Note) {
    replyingTo = note.id
    replyDraft = ''
    await tick()
    replyField?.focus()
  }

  function reply(note: Note) {
    if (!replyDraft.trim()) return
    note.replies.push(mine(replyDraft.trim()))
    note.collapsed = false
    replyingTo = null
  }

  function post(event: SubmitEvent) {
    event.preventDefault()
    if (!draft.trim()) return
    notes.push(mine(draft.trim()))
    draft = ''
  }
</script>

{#snippet comment(note: Note)}
  <Comment.Root
    id="comment-{note.id}"
    highlighted={note.highlighted}
  >
    <Comment.Avatar>
      <Avatar.Root
        size="sm"
        aria-hidden="true"
      >
        <Avatar.Fallback>{note.initials}</Avatar.Fallback>
      </Avatar.Root>
    </Comment.Avatar>
    <Comment.Content>
      <Comment.Header>
        <Comment.Author as="h3">{note.author}</Comment.Author>
        {#if note.isAuthor}
          <Badge.Root size="sm">{m.comment_badge_author()}</Badge.Root>
        {/if}
        <Comment.Time datetime={note.datetime}>{note.time}</Comment.Time>
      </Comment.Header>
      <Comment.Body><p>{note.body}</p></Comment.Body>
      <Comment.Actions>
        <Button.Root
          variant="ghost"
          tone="neutral"
          size="sm"
          aria-pressed={note.liked ?? false}
          onclick={() => {
            note.liked = !note.liked
            note.likes += note.liked ? 1 : -1
          }}
        >
          <HeartIcon fill={note.liked ? 'currentColor' : 'none'} />
          {m.comment_likes({ count: note.likes })}
        </Button.Root>
        <Button.Root
          variant="ghost"
          tone="neutral"
          size="sm"
          aria-expanded={replyingTo === note.id}
          aria-controls={replyingTo === note.id
            ? `reply-${note.id}`
            : undefined}
          onclick={() => openReply(note)}
        >
          <MessageCircleIcon />
          {m.comment_reply()}
        </Button.Root>
        {#if note.replies.length}
          <Button.Root
            variant="ghost"
            tone="neutral"
            size="sm"
            aria-expanded={!note.collapsed}
            aria-controls="replies-{note.id}"
            onclick={() => (note.collapsed = !note.collapsed)}
          >
            {note.collapsed
              ? m.comment_show_replies({ count: count(note.replies) })
              : m.comment_hide_replies()}
          </Button.Root>
        {/if}
      </Comment.Actions>

      {#if replyingTo === note.id}
        <Comment.Composer
          id="reply-{note.id}"
          aria-label={m.comment_reply_label({ name: note.author })}
          onsubmit={(event) => {
            event.preventDefault()
            reply(note)
          }}
        >
          <Textarea.Root
            bind:ref={replyField}
            bind:value={replyDraft}
            size="sm"
            rows={2}
            aria-label={m.comment_reply_label({ name: note.author })}
            placeholder={m.comment_placeholder()}
          />
          <Comment.ComposerActions>
            <Button.Root
              variant="ghost"
              tone="neutral"
              size="sm"
              onclick={() => (replyingTo = null)}
              >{m.common_cancel()}</Button.Root
            >
            <Button.Root
              type="submit"
              size="sm"
              disabled={!replyDraft.trim()}
              >{m.comment_send_reply()}</Button.Root
            >
          </Comment.ComposerActions>
        </Comment.Composer>
      {/if}

      {#if note.replies.length}
        <Comment.Replies
          id="replies-{note.id}"
          hidden={note.collapsed}
          aria-label={m.comment_replies_label({ name: note.author })}
        >
          {#each note.replies as replyNote (replyNote.id)}
            {@render comment(replyNote)}
          {/each}
        </Comment.Replies>
      {/if}
    </Comment.Content>
  </Comment.Root>
{/snippet}

<section
  aria-labelledby="comments-title"
  class="flex max-w-layout-md flex-col gap-xl"
>
  <h2
    id="comments-title"
    class="text-heading-md text-fg"
  >
    {m.comment_count({ count: count(notes) })}
  </h2>

  <Comment.Composer
    aria-label={m.comment_compose_label()}
    onsubmit={post}
  >
    <Textarea.Root
      bind:value={draft}
      rows={2}
      aria-label={m.comment_compose_label()}
      placeholder={m.comment_placeholder()}
    />
    <Comment.ComposerActions>
      <Button.Root
        type="submit"
        disabled={!draft.trim()}
        >{m.comment_send()}</Button.Root
      >
    </Comment.ComposerActions>
  </Comment.Composer>

  <Comment.Thread aria-label={m.comment_thread_label()}>
    {#each notes as note (note.id)}
      {@render comment(note)}
    {/each}
  </Comment.Thread>
</section>
