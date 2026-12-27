<script
  lang="ts"
  module
>
  import HeartIcon from '@lucide/svelte/icons/heart'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, userEvent, waitFor, within } from 'storybook/test'

  import * as Avatar from '@guillaumecatel/svelte/components/avatar'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Comment from '@guillaumecatel/svelte/components/comment'

  import CommentsExample from '../../helpers/CommentsExample.svelte'
  import commentsSource from '../../helpers/CommentsExample.svelte?raw'
  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Components/Comment',
    component: Comment.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Read and write comments, with nested replies. A `Thread` lists the comments; each `Root` is an `article` named by its `Author`, with an `Avatar`, a `Header` (author, `Time`, badges), a `Body` and `Actions`; its `Replies` nest in its `Content`, tied by a line, as deep as the conversation goes. A `Composer` (Ctrl or ⌘ + Enter sends it) writes a comment or a reply. Avatars, buttons and fields come from the other components, through the parts.',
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
    docs: { source: { code: commentsSource, language: 'svelte' } },
  }
</script>

<Story
  name="Thread"
  parameters={fullSource}
  play={async ({ canvas }) => {
    const thread = canvas.getByRole('list', { name: m.comment_thread_label() })
    // Two comments, one reply and a reply to the reply: lists nest.
    await expect(within(thread).getAllByRole('article')).toHaveLength(4)
    const first = canvas.getByRole('article', {
      name: m.comment_author_oren(),
    })
    await expect(
      within(first).getByRole('list', {
        name: m.comment_replies_label({ name: m.comment_author_oren() }),
      }),
    ).toBeVisible()

    // Reply to the first comment.
    const [replyButton] = within(first).getAllByRole('button', {
      name: m.comment_reply(),
    })
    await userEvent.click(replyButton as HTMLElement)
    const form = canvas.getByRole('form', {
      name: m.comment_reply_label({ name: m.comment_author_oren() }),
    })
    const field = within(form).getByRole('textbox')
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.type(field, m.comment_new_text())
    await userEvent.keyboard('{Control>}{Enter}{/Control}')
    await expect(
      canvas.getByRole('article', { name: m.comment_you() }),
    ).toBeVisible()
    await expect(form).not.toBeInTheDocument()

    // Hide the replies of the first comment.
    // Its own button comes first: the others belong to its replies.
    const [hide] = within(first).getAllByRole('button', {
      name: m.comment_hide_replies(),
    })
    await userEvent.click(hide as HTMLElement)
    await expect(
      within(first).queryByRole('article', { name: m.comment_you() }),
    ).not.toBeInTheDocument()

    // And show them again: the screenshot shows the whole thread.
    await userEvent.click(hide as HTMLElement)
    await expect(
      within(first).getByRole('article', { name: m.comment_you() }),
    ).toBeVisible()
  }}
>
  {#snippet template()}
    <CommentsExample />
  {/snippet}
</Story>

<Story
  name="Single"
  play={async ({ canvas }) => {
    const like = canvas.getByRole('button', {
      name: m.comment_likes({ count: 12 }),
    })
    await expect(like).toHaveAttribute('aria-pressed', 'false')
    await expect(
      canvas.getByRole('article', { name: m.comment_author_oren() }),
    ).toBeVisible()
  }}
>
  {#snippet template()}
    <!-- A comment on its own (a quote, a notification): a `div`, not an item. -->
    <Comment.Root
      as="div"
      class="max-w-layout-sm"
    >
      <Comment.Avatar>
        <Avatar.Root
          size="sm"
          aria-hidden="true"
        >
          <Avatar.Fallback>{m.comment_initials_oren()}</Avatar.Fallback>
        </Avatar.Root>
      </Comment.Avatar>
      <Comment.Content>
        <Comment.Header>
          <Comment.Author>{m.comment_author_oren()}</Comment.Author>
          <Comment.Time datetime="2026-12-07T08:12:00Z"
            >{m.comment_time_hours({ count: 3 })}</Comment.Time
          >
        </Comment.Header>
        <Comment.Body>{m.comment_body_1()}</Comment.Body>
        <Comment.Actions>
          <Button.Root
            variant="ghost"
            tone="neutral"
            size="sm"
            aria-pressed="false"
          >
            <HeartIcon />
            {m.comment_likes({ count: 12 })}
          </Button.Root>
        </Comment.Actions>
      </Comment.Content>
    </Comment.Root>
  {/snippet}
</Story>
