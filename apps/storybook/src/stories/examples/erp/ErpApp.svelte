<script lang="ts">
  import BellIcon from '@lucide/svelte/icons/bell'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import LogOutIcon from '@lucide/svelte/icons/log-out'
  import MenuIcon from '@lucide/svelte/icons/menu'
  import SettingsIcon from '@lucide/svelte/icons/settings'
  import UserIcon from '@lucide/svelte/icons/user'
  import XIcon from '@lucide/svelte/icons/x'

  import * as Avatar from '@guillaumecatel/svelte/components/avatar'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Card from '@guillaumecatel/svelte/components/card'
  import * as Drawer from '@guillaumecatel/svelte/components/drawer'
  import * as Menu from '@guillaumecatel/svelte/components/menu'
  import * as Splitter from '@guillaumecatel/svelte/components/splitter'
  import * as Toast from '@guillaumecatel/svelte/components/toast'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../../translations/messages.js'
  import ModeToggle from '../shared/ModeToggle.svelte'
  import { NAVIGATION, ORDERS, type Order, type PageId } from './data'
  import Navigation from './Navigation.svelte'
  import OrdersPage from './OrdersPage.svelte'

  interface Props {
    /**
     * `split`: resizable navigation pane; `stacked`: navigation in a drawer;
     * `auto`: split from the `md` breakpoint (48rem).
     */
    layout?: 'auto' | 'split' | 'stacked'
  }

  let { layout = 'auto' }: Props = $props()

  // ---------------------------------------------------------------- layout

  const WIDE = '(min-width: 48rem)'
  let wide = $state(
    typeof window !== 'undefined' && window.matchMedia(WIDE).matches,
  )
  $effect(() => {
    const query = window.matchMedia(WIDE)
    const update = () => (wide = query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  })
  const split = $derived(layout === 'split' || (layout === 'auto' && wide))

  // ---------------------------------------------------------------- state

  let page = $state<PageId>('orders')
  let navOpen = $state(false)
  let orders = $state<Order[]>([...ORDERS])

  const pending = $derived(orders.filter((o) => o.status === 'pending').length)
  const pageLabel = $derived(
    NAVIGATION.find((item) => item.id === page)?.label() ?? '',
  )

  function navigate(next: PageId) {
    page = next
    navOpen = false
  }

  const toaster = Toast.createToaster({ placement: 'bottom-end', gap: 12 })

  function createOrder(order: Omit<Order, 'id' | 'date' | 'status'>) {
    const id = `SO-${String(1043 + orders.length - ORDERS.length).padStart(5, '0')}`
    orders = [
      { ...order, id, date: '2026-12-01', status: 'pending' },
      ...orders,
    ]
    toaster.create({
      title: m.erp_order_created({ id }),
      description: m.erp_order_created_description({
        customer: order.customer,
      }),
      type: 'success',
    })
  }
</script>

{#snippet header()}
  <header
    class="flex items-center gap-sm border-b border-border bg-surface px-md py-sm"
  >
    {#if !split}
      <Button.Root
        variant="ghost"
        tone="neutral"
        iconOnly
        aria-label={m.erp_open_navigation()}
        onclick={() => (navOpen = true)}
      >
        <MenuIcon />
      </Button.Root>
    {/if}
    <p class="me-auto truncate text-action-md text-fg-muted">
      Acme ERP <span aria-hidden="true">/</span>
      <span class="text-fg">{pageLabel}</span>
    </p>
    <ModeToggle />
    <Button.Root
      variant="ghost"
      tone="neutral"
      iconOnly
      aria-label={m.erp_notifications()}
    >
      <BellIcon />
    </Button.Root>
    <Menu.Root>
      <Menu.Trigger>
        <Avatar.Root
          size="xs"
          aria-hidden="true"
        >
          <Avatar.Fallback>{m.erp_user_initials()}</Avatar.Fallback>
        </Avatar.Root>
        <!-- Visible from sm, always announced. -->
        <span class="sr-only sm:not-sr-only">{m.erp_user_name()}</span>
        <Menu.Indicator>
          <ChevronDownIcon />
        </Menu.Indicator>
      </Menu.Trigger>
      <Portal.Root>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.ItemGroup>
              <Menu.ItemGroupLabel>{m.erp_user_role()}</Menu.ItemGroupLabel>
              <Menu.Item value="profile"
                ><UserIcon />{m.erp_profile()}</Menu.Item
              >
              <Menu.Item value="preferences"
                ><SettingsIcon />{m.erp_preferences()}</Menu.Item
              >
            </Menu.ItemGroup>
            <Menu.Separator />
            <Menu.Item value="sign-out"
              ><LogOutIcon />{m.erp_sign_out()}</Menu.Item
            >
          </Menu.Content>
        </Menu.Positioner>
      </Portal.Root>
    </Menu.Root>
  </header>
{/snippet}

{#snippet content()}
  <main
    class="min-h-0 flex-1 overflow-auto bg-bg-canvas"
    aria-label={pageLabel}
  >
    {#if page === 'orders'}
      <OrdersPage
        {orders}
        onCreate={createOrder}
      />
    {:else}
      <div class="p-md md:p-xl">
        <Card.Root class="max-w-layout-md">
          <Card.Header>
            <Card.Title>{pageLabel}</Card.Title>
            <Card.Description>
              {m.erp_placeholder_description()}
            </Card.Description>
          </Card.Header>
          <Card.Footer>
            <Button.Root
              variant="outline"
              tone="neutral"
              onclick={() => navigate('orders')}
              >{m.erp_go_to_orders()}</Button.Root
            >
          </Card.Footer>
        </Card.Root>
      </div>
    {/if}
  </main>
{/snippet}

<div class="flex h-dvh min-h-layout-xs flex-col bg-bg-canvas text-fg">
  {#if split}
    <Splitter.Root
      panels={[
        { id: 'navigation', minSize: 14, maxSize: 35 },
        { id: 'workspace' },
      ]}
      defaultSize={[20, 80]}
    >
      <Splitter.Panel id="navigation">
        <Navigation
          current={page}
          onNavigate={navigate}
          {pending}
        />
      </Splitter.Panel>
      <Splitter.ResizeTrigger
        id="navigation:workspace"
        aria-label={m.erp_resize_navigation()}
      >
        <Splitter.ResizeTriggerIndicator />
      </Splitter.ResizeTrigger>
      <Splitter.Panel id="workspace">
        <div class="flex h-full min-h-0 w-full flex-col">
          {@render header()}
          {@render content()}
        </div>
      </Splitter.Panel>
    </Splitter.Root>
  {:else}
    {@render header()}
    {@render content()}

    <Drawer.Root
      bind:open={navOpen}
      swipeDirection="start"
    >
      <Portal.Root>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Title class="sr-only">{m.erp_navigation()}</Drawer.Title>
            <Navigation
              current={page}
              onNavigate={navigate}
              {pending}
            />
            <Drawer.CloseTrigger aria-label={m.erp_close_navigation()}
              ><XIcon /></Drawer.CloseTrigger
            >
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal.Root>
    </Drawer.Root>
  {/if}

  <Toast.Toaster {toaster}>
    {#snippet children(toast)}
      <Toast.Root>
        <Toast.Title>{toast().title}</Toast.Title>
        <Toast.Description>{toast().description}</Toast.Description>
        <Toast.CloseTrigger aria-label={m.common_dismiss()}
          ><XIcon /></Toast.CloseTrigger
        >
      </Toast.Root>
    {/snippet}
  </Toast.Toaster>
</div>
