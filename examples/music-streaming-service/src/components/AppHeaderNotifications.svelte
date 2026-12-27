<script lang="ts">
  import BellIcon from '@lucide/svelte/icons/bell'
  import BellDotIcon from '@lucide/svelte/icons/bell-dot'
  import DiscIcon from '@lucide/svelte/icons/disc-3'
  import ListMusicIcon from '@lucide/svelte/icons/list-music'
  import UserPlusIcon from '@lucide/svelte/icons/user-plus'

  import * as Avatar from '@guillaumecatel/svelte/components/avatar'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Item from '@guillaumecatel/svelte/components/item'
  import * as Popover from '@guillaumecatel/svelte/components/popover'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import * as VisuallyHidden from '@guillaumecatel/svelte/utilities/visually-hidden'

  import {
    MAX_AGE,
    NOTIFICATIONS,
    NOTIFICATIONS_COOKIE,
    type NotificationId,
    serializeRead,
  } from '#/lib/account'
  import { setCookie } from '#/lib/cookies'
  import { uniqueId } from '#/lib/unique-id'
  import { m } from '#/messages/messages'
  import { getLocale } from '#/messages/runtime'

  import Hint from './Hint.svelte'

  /**
   * The bell of the header and its popover: the demo notifications, the
   * unread ones marked by a dot, and a button marking them all as read.
   */
  interface Props {
    /** The notifications already read, from their cookie. */
    read: NotificationId[]
  }

  const { read: initialRead }: Props = $props()

  const id = uniqueId('notifications')
  const titleId = `${id}-title`

  /** Demo notifications: their icon, their text, how long ago (hours). */
  const notifications = {
    'new-release': {
      icon: DiscIcon,
      text: () =>
        m['examples.music-streaming-app.header.notifications_new_release']({
          artist: 'Nova Lights',
        }),
      hours: 2,
    },
    'playlist-updated': {
      icon: ListMusicIcon,
      text: () =>
        m['examples.music-streaming-app.header.notifications_playlist_updated'](
          { playlist: 'Night Drive' },
        ),
      hours: 26,
    },
    'new-follower': {
      icon: UserPlusIcon,
      text: () =>
        m['examples.music-streaming-app.header.notifications_new_follower']({
          name: 'Sam Rivera',
        }),
      hours: 72,
    },
  } satisfies Record<NotificationId, unknown>

  /** "2 hours ago", "yesterday"…, in the page's language. */
  const ago = (hours: number) => {
    const format = new Intl.RelativeTimeFormat(getLocale(), { numeric: 'auto' })
    return hours < 24
      ? format.format(-hours, 'hour')
      : format.format(-Math.round(hours / 24), 'day')
  }

  // Starts from the cookie, then follows what the popover marks as read.
  // svelte-ignore state_referenced_locally
  let read = $state(initialRead)
  const unread = $derived(NOTIFICATIONS.filter((id) => !read.includes(id)))

  const markAllRead = () => {
    read = [...NOTIFICATIONS]
    void setCookie(NOTIFICATIONS_COOKIE, serializeRead(read), MAX_AGE)
  }

  const label = $derived(
    unread.length
      ? m['examples.music-streaming-app.header.notifications_new']()
      : m['examples.music-streaming-app.header.notifications'](),
  )
</script>

<!-- No portal: it renders in the header, which persists across pages. -->
<Popover.Root
  {id}
  ids={{ trigger: id }}
  positioning={{ placement: 'bottom-end' }}
>
  <Hint
    label={m['examples.music-streaming-app.header.notifications']()}
    {id}
  >
    {#snippet children(hint)}
      <Popover.Trigger>
        {#snippet asChild(props)}
          <Button.Root
            {...props(hint({ 'aria-label': label }))}
            class={undefined}
            variant="ghost"
            tone="neutral"
            iconOnly
          >
            <Swap.Root swap={unread.length > 0}>
              <Swap.Indicator type="on">
                <BellDotIcon />
              </Swap.Indicator>
              <Swap.Indicator type="off">
                <BellIcon />
              </Swap.Indicator>
            </Swap.Root>
          </Button.Root>
        {/snippet}
      </Popover.Trigger>
    {/snippet}
  </Hint>
  <Popover.Positioner>
    <Popover.Content
      aria-labelledby={titleId}
      style="inline-size: min(calc(var(--ds-space-7xl) * 2), calc(100vw - var(--ds-space-xl) * 2)); max-inline-size: none"
    >
      <Stack.Root gap="sm">
        <Stack.Root
          direction="row"
          align="center"
          justify="between"
          gap="md"
        >
          <Popover.Title id={titleId}
            >{m[
              'examples.music-streaming-app.header.notifications'
            ]()}</Popover.Title
          >
          <Button.Root
            variant="ghost"
            tone="neutral"
            size="sm"
            disabled={unread.length === 0}
            onclick={markAllRead}
          >
            {m[
              'examples.music-streaming-app.header.notifications_mark_all_read'
            ]()}
          </Button.Root>
        </Stack.Root>

        <Stack.Root
          as="ul"
          gap="none"
        >
          {#each NOTIFICATIONS as notification (notification)}
            {@const {
              icon: NotificationIcon,
              text,
              hours,
            } = notifications[notification]}
            {@const isUnread = unread.includes(notification)}
            <Item.Root
              as="li"
              padding="sm"
            >
              <Item.Media>
                <Avatar.Root size="md">
                  <Avatar.Fallback>
                    <NotificationIcon />
                  </Avatar.Fallback>
                </Avatar.Root>
              </Item.Media>
              <Item.Content>
                <Text.Root
                  variant="body-sm"
                  tone={isUnread ? 'default' : 'muted'}
                >
                  {text()}
                </Text.Root>
                <Text.Root
                  variant="caption"
                  tone="muted"
                >
                  {ago(hours)}
                </Text.Root>
              </Item.Content>
              {#if isUnread}
                <Item.Actions>
                  <!-- A dot, in the accent color; read as "unread". -->
                  <Box.Root
                    style="inline-size: var(--ds-space-xs); block-size: var(--ds-space-xs); border-radius: 50%; border: var(--ds-border-width-md) solid var(--ds-color-accent-edge); background: var(--ds-color-accent-solid)"
                  >
                    <VisuallyHidden.Root>
                      {m[
                        'examples.music-streaming-app.header.notifications_unread'
                      ]()}
                    </VisuallyHidden.Root>
                  </Box.Root>
                </Item.Actions>
              {/if}
            </Item.Root>
          {/each}
        </Stack.Root>
      </Stack.Root>
    </Popover.Content>
  </Popover.Positioner>
</Popover.Root>
