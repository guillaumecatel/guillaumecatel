<script lang="ts">
  import MenuIcon from '@lucide/svelte/icons/menu'
  import OrbitIcon from '@lucide/svelte/icons/orbit'
  import XIcon from '@lucide/svelte/icons/x'

  import { button, focusRing } from '@guillaumecatel/recipes/shared'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Drawer from '@guillaumecatel/svelte/components/drawer'
  import * as Icon from '@guillaumecatel/svelte/components/icon'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../../translations/messages.js'
  import ModeToggle from '../shared/ModeToggle.svelte'
  import { NAVIGATION, PRODUCT } from './data'

  let menuOpen = $state(false)

  const link = `rounded-element-sm px-xs text-fg-muted transition-control hover:text-fg ${focusRing}`
</script>

<header
  class="sticky top-0 z-(--ds-z-sticky) border-b border-border bg-surface"
>
  <div
    class="mx-auto flex w-full max-w-(--breakpoint-xl) items-center gap-lg px-md py-sm md:px-xl"
  >
    <a
      href="/"
      class="flex items-center gap-xs rounded-element-sm text-heading-sm text-fg {focusRing}"
    >
      <span class="text-action-fg"
        ><Icon.Root><OrbitIcon /></Icon.Root></span
      >
      {PRODUCT.name}
    </a>

    <nav
      aria-label={m.erp_main()}
      class="hidden md:block"
    >
      <ul class="flex items-center gap-sm">
        {#each NAVIGATION as item (item.href)}
          <li>
            <a
              href={item.href}
              class="{link} py-3xs text-action-md"
              >{item.label()}</a
            >
          </li>
        {/each}
      </ul>
    </nav>

    <div class="ms-auto flex items-center gap-xs">
      <ModeToggle />
    </div>
    <div class="hidden items-center gap-xs md:flex">
      <a
        href="#sign-in"
        class={button({ variant: 'ghost', tone: 'neutral' })}
        >{m.landing_sign_in()}</a
      >
      <a
        href="#get-started"
        class={button()}
        >{m.landing_start_trial()}</a
      >
    </div>

    <Button.Root
      variant="ghost"
      tone="neutral"
      iconOnly
      class="md:hidden"
      aria-label={m.landing_open_menu()}
      onclick={() => (menuOpen = true)}
    >
      <MenuIcon />
    </Button.Root>
  </div>
</header>

<Drawer.Root
  bind:open={menuOpen}
  swipeDirection="end"
>
  <Portal.Root>
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Title>{m.landing_menu()}</Drawer.Title>
        <nav aria-label={m.landing_mobile()}>
          <ul class="flex flex-col gap-2xs">
            {#each NAVIGATION as item (item.href)}
              <li>
                <a
                  href={item.href}
                  class="block {link} py-xs text-action-lg"
                  onclick={() => (menuOpen = false)}
                  >{item.label()}</a
                >
              </li>
            {/each}
          </ul>
        </nav>
        <div class="mt-auto flex flex-col gap-xs">
          <a
            href="#sign-in"
            class={button({ variant: 'outline', tone: 'neutral' })}
            >{m.landing_sign_in()}</a
          >
          <a
            href="#get-started"
            class={button()}
            >{m.landing_start_trial()}</a
          >
        </div>
        <Drawer.CloseTrigger aria-label={m.landing_close_menu()}
          ><XIcon /></Drawer.CloseTrigger
        >
      </Drawer.Content>
    </Drawer.Positioner>
  </Portal.Root>
</Drawer.Root>
