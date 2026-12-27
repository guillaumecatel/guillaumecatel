<script lang="ts">
  import { actions } from 'astro:actions'
  import { navigate } from 'astro:transitions/client'
  import LogOutIcon from '@lucide/svelte/icons/log-out'
  import SettingsIcon from '@lucide/svelte/icons/settings'

  import * as Avatar from '@guillaumecatel/svelte/components/avatar'
  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Item from '@guillaumecatel/svelte/components/item'
  import * as Menu from '@guillaumecatel/svelte/components/menu'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import AppLocale from '#/components/AppLocale.svelte'
  import type { Member, NotificationId } from '#/lib/account'
  import { initials, withRedirect } from '#/lib/auth'
  import { toaster } from '#/lib/toaster'
  import { uniqueId } from '#/lib/unique-id'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import AppHeaderNotifications from './AppHeaderNotifications.svelte'
  import Hint from './Hint.svelte'

  interface Props {
    /** Shows the menus; otherwise, the log in and sign up buttons. */
    loggedIn: boolean
    /** The notifications already read, from their cookie. */
    read: NotificationId[]
    /** Who signed in (`#/lib/account`). */
    member: Member
  }

  const { loggedIn, read: initialRead, member }: Props = $props()

  /** Every demo member has the same plan. */
  const PLAN = 'Premium'

  /** Under their trigger, aligned on its end (one object, not one per render). */
  // No portal: the menus render in the header, so they persist with it
  // across pages (a portal's content leaves with the old page's body).
  const positioning = { placement: 'bottom-end' } as const

  /** The account's items that lead to a page. */
  const pages: Record<string, string> = { settings: '/settings' }

  const accountId = uniqueId('account')

  let root = $state<HTMLElement | null>(null)

  /**
   * Renders the page again, for the account the server now sees. The header
   * keeps the account from page to page (`transition:persist`): not this
   * once, or the old one would stay.
   */
  const reload = () => {
    root
      ?.closest('[data-astro-transition-persist]')
      ?.removeAttribute('data-astro-transition-persist')
    return navigate(location.pathname + location.search, { history: 'replace' })
  }

  const signOut = async () => {
    await actions.signOut()
    await reload()
    toaster.create({
      title: m['examples.music-streaming-app.header.signed_out'](),
      type: 'info',
    })
  }

  /**
   * Points a form's link back to the page shown as it is followed: the
   * header stays from page to page, so its links cannot say it beforehand.
   */
  const comeBack = (page: string) => (event: MouseEvent) => {
    const link = event.currentTarget as HTMLAnchorElement
    link.href = withRedirect(
      localizeHref(page),
      location.pathname + location.search,
    )
  }
</script>

<AppLocale>
  <!-- Menu's and Avatar's parts read their root's context: composed here, not in Astro. -->
  <Stack.Root
    bind:ref={root}
    direction="row"
    gap="md"
    align="center"
  >
    {#if loggedIn}
      <AppHeaderNotifications read={initialRead} />

      <Menu.Root
        id={accountId}
        ids={{ trigger: accountId }}
        {positioning}
        onSelect={(details) => {
          if (details.value === 'sign-out') void signOut()
          const page = pages[details.value]
          if (page) void navigate(localizeHref(page))
        }}
      >
        <Hint
          label={m['examples.music-streaming-app.header.account']({
            name: member.name,
          })}
          id={accountId}
        >
          {#snippet children(hint)}
            <Menu.Trigger>
              {#snippet asChild(props)}
                <Button.Root
                  {...props(
                    hint({
                      'aria-label': m[
                        'examples.music-streaming-app.header.account'
                      ]({
                        name: member.name,
                      }),
                    }),
                  )}
                  variant="ghost"
                  tone="neutral"
                  iconOnly
                >
                  <!-- No picture behind the demo account: its initials. -->
                  <Avatar.Root size="sm">
                    <Avatar.Fallback>{initials(member.name)}</Avatar.Fallback>
                  </Avatar.Root>
                </Button.Root>
              {/snippet}
            </Menu.Trigger>
          {/snippet}
        </Hint>
        <Menu.Positioner>
          <Menu.Content>
            <!-- Who is signed in, above what they can do. -->
            <Box.Root
              paddingX="sm"
              paddingY="xs"
            >
              <Item.Root>
                <Item.Media>
                  <Avatar.Root size="md">
                    <Avatar.Fallback>{initials(member.name)}</Avatar.Fallback>
                  </Avatar.Root>
                </Item.Media>
                <Item.Content>
                  <Item.Title>{member.name}</Item.Title>
                  <Item.Description>{member.email}</Item.Description>
                </Item.Content>
                <Item.Actions>
                  <Badge.Root
                    variant="subtle"
                    tone="neutral"
                  >
                    {PLAN}
                  </Badge.Root>
                </Item.Actions>
              </Item.Root>
            </Box.Root>
            <Menu.Separator />
            <Menu.Item value="settings">
              <SettingsIcon />
              {m['examples.music-streaming-app.header.settings']()}
            </Menu.Item>
            <Menu.Separator />
            <Menu.Item value="sign-out">
              <LogOutIcon />
              {m['examples.music-streaming-app.header.sign_out']()}
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    {:else}
      <Button.Root
        href={localizeHref('/login')}
        variant="ghost"
        tone="neutral"
        onclick={comeBack('/login')}
      >
        {m['examples.music-streaming-app.header.log_in']()}
      </Button.Root>
      <Button.Root
        href={localizeHref('/signup')}
        tone="neutral"
        onclick={comeBack('/signup')}
      >
        {m['examples.music-streaming-app.header.sign_up']()}
      </Button.Root>
    {/if}
  </Stack.Root>
</AppLocale>
