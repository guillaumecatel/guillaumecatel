<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import MinusIcon from '@lucide/svelte/icons/minus'
  import PlusIcon from '@lucide/svelte/icons/plus'

  import { button, focusRing } from '@guillaumecatel/recipes/shared'
  import * as Accordion from '@guillaumecatel/svelte/components/accordion'
  import * as Marquee from '@guillaumecatel/svelte/components/marquee'
  import * as NumberInput from '@guillaumecatel/svelte/components/number-input'
  import * as Tabs from '@guillaumecatel/svelte/components/tabs'

  import { m } from '../../../translations/messages.js'
  import Artwork from '../shared/Artwork.svelte'
  import { date, price } from '../shared/format'
  import ModeToggle from '../shared/ModeToggle.svelte'
  import NewsletterForm from '../shared/NewsletterForm.svelte'
  import { DAYS, FAQ, FESTIVAL, PASSES } from './data'

  let day = $state('friday')
  let quantities = $state<Record<string, number>>(
    Object.fromEntries(PASSES.map((pass) => [pass.id, 0])),
  )

  const tickets = $derived(
    PASSES.reduce((sum, pass) => sum + (quantities[pass.id] ?? 0), 0),
  )
  const total = $derived(
    PASSES.reduce(
      (sum, pass) => sum + (quantities[pass.id] ?? 0) * pass.price,
      0,
    ),
  )
  const everyone = DAYS.flatMap((item) => [...item.headliners, ...item.artists])
  const dates = `${date(FESTIVAL.start, { day: 'numeric' })}–${date(FESTIVAL.end, { day: 'numeric', month: 'long', year: 'numeric' })}`

  const gutter = 'px-lg md:px-xl'
  const overline = 'text-overline text-fg-muted'
  const link = `rounded-element-sm text-label-sm transition-control hover:text-fg-muted ${focusRing}`
</script>

<div class="min-h-dvh bg-bg-canvas text-fg">
  <header
    class="{gutter} sticky top-0 z-(--ds-z-sticky) flex items-center justify-between gap-md border-b border-border bg-bg-canvas py-sm"
  >
    <a
      href="/"
      class="text-heading-sm uppercase {focusRing}"
      >{FESTIVAL.name}</a
    >
    <nav aria-label={m.festival_nav()}>
      <ul class="hidden gap-lg md:flex">
        <li>
          <a
            href="#lineup"
            class={link}
            >{m.festival_lineup()}</a
          >
        </li>
        <li>
          <a
            href="#tickets"
            class={link}
            >{m.festival_tickets()}</a
          >
        </li>
        <li>
          <a
            href="#info"
            class={link}
            >{m.festival_info()}</a
          >
        </li>
      </ul>
    </nav>
    <div class="flex items-center gap-xs">
      <ModeToggle />
      <a
        href="#tickets"
        class={button({ size: 'sm' })}
        >{m.festival_get_pass()}</a
      >
    </div>
  </header>

  <main>
    <!-- Hero -->
    <section aria-labelledby="festival-title">
      <div class="{gutter} flex flex-col gap-xl pt-2xl pb-xl">
        <div class="grid grid-cols-2 gap-md md:grid-cols-4 {overline} text-fg">
          <p>{dates}</p>
          <p>{m.festival_location()}</p>
          <p class="hidden md:block">{m.festival_edition()}</p>
          <p class="hidden text-end md:block">{m.festival_capacity()}</p>
        </div>
        <h1
          id="festival-title"
          class="text-display-lg uppercase md:text-display-xl"
        >
          {FESTIVAL.name}
          <span class="text-fg-muted">{FESTIVAL.edition}</span>
        </h1>
        <div class="grid gap-lg md:grid-cols-2">
          <p class="max-w-layout-lg text-heading-md text-balance">
            {m.festival_tagline()}
          </p>
          <div class="flex items-end md:justify-end">
            <a
              href="#tickets"
              class={button({ size: 'lg' })}
            >
              {m.festival_get_pass()}
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </div>
      <Artwork
        seed={19}
        kind="waves"
        ratio={2.5}
        class="aspect-5/2 w-full"
      />
    </section>

    <div class="border-b border-border py-md">
      <Marquee.Root
        pauseOnInteraction
        speed={30}
        aria-label={m.festival_artists()}
      >
        <Marquee.Viewport>
          <Marquee.Content>
            {#each everyone as artist (artist)}
              <Marquee.Item>
                <span class="px-md text-heading-md uppercase">{artist}</span>
                <span
                  class="text-fg-muted"
                  aria-hidden="true"
                  >/</span
                >
              </Marquee.Item>
            {/each}
          </Marquee.Content>
        </Marquee.Viewport>
      </Marquee.Root>
    </div>

    <!-- Line-up -->
    <section
      id="lineup"
      aria-labelledby="lineup-title"
      class="{gutter} flex scroll-mt-5xl flex-col gap-xl py-4xl"
    >
      <div class="flex flex-wrap items-end justify-between gap-md">
        <h2
          id="lineup-title"
          class="text-heading-2xl uppercase md:text-display"
        >
          {m.festival_lineup()}
        </h2>
        <p class={overline}>
          {m.festival_lineup_count({ count: everyone.length })}
        </p>
      </div>
      <Tabs.Root bind:value={day}>
        <Tabs.List aria-label={m.festival_days()}>
          {#each DAYS as item (item.id)}
            <Tabs.Trigger value={item.id}>
              {item.label()}
              <span class="text-fg-muted"
                >{date(item.date, { day: 'numeric', month: 'short' })}</span
              >
            </Tabs.Trigger>
          {/each}
          <Tabs.Indicator />
        </Tabs.List>
        {#each DAYS as item (item.id)}
          <Tabs.Content value={item.id}>
            <div class="flex flex-col gap-lg pt-xl">
              <ul class="flex flex-wrap gap-x-md text-display uppercase">
                {#each item.headliners as artist, index (artist)}
                  <li>
                    {artist}{#if index < item.headliners.length - 1}
                      <span
                        class="ms-md text-fg-muted"
                        aria-hidden="true"
                        >/</span
                      >
                    {/if}
                  </li>
                {/each}
              </ul>
              <ul
                class="flex flex-wrap gap-x-sm text-heading-lg text-fg-muted uppercase"
              >
                {#each item.artists as artist, index (artist)}
                  <li>
                    {artist}{#if index < item.artists.length - 1}
                      <span
                        class="ms-sm"
                        aria-hidden="true"
                        >/</span
                      >
                    {/if}
                  </li>
                {/each}
              </ul>
            </div>
          </Tabs.Content>
        {/each}
      </Tabs.Root>
    </section>

    <!-- Tickets -->
    <section
      id="tickets"
      aria-labelledby="tickets-title"
      class="{gutter} grid scroll-mt-5xl gap-xl border-t border-border py-4xl lg:grid-cols-[2fr_1fr]"
    >
      <div class="flex flex-col gap-xl">
        <h2
          id="tickets-title"
          class="text-heading-2xl uppercase md:text-display"
        >
          {m.festival_tickets()}
        </h2>
        <ul class="grid gap-lg md:grid-cols-3">
          {#each PASSES as pass (pass.id)}
            <li
              class="flex flex-col gap-md border-t border-border-strong pt-md"
            >
              <div class="flex flex-col gap-xs">
                <h3 class="text-heading-sm uppercase">{pass.name()}</h3>
                <p class="text-body-sm text-fg-muted">{pass.description()}</p>
              </div>
              <p class="mt-auto text-heading-lg tabular-nums">
                {price(pass.price)}
              </p>
              <NumberInput.Root
                size="sm"
                min={0}
                max={8}
                value={String(quantities[pass.id] ?? 0)}
                onValueChange={(details) => {
                  quantities[pass.id] = Number.isNaN(details.valueAsNumber)
                    ? 0
                    : details.valueAsNumber
                }}
              >
                <NumberInput.Label class="sr-only"
                  >{m.festival_quantity({
                    pass: pass.name(),
                  })}</NumberInput.Label
                >
                <NumberInput.Control>
                  <NumberInput.DecrementTrigger
                    ><MinusIcon /></NumberInput.DecrementTrigger
                  >
                  <NumberInput.Input />
                  <NumberInput.IncrementTrigger
                    ><PlusIcon /></NumberInput.IncrementTrigger
                  >
                </NumberInput.Control>
              </NumberInput.Root>
            </li>
          {/each}
        </ul>
      </div>
      <aside
        aria-labelledby="order-title"
        class="flex flex-col gap-md self-end border border-border p-lg"
      >
        <h3
          id="order-title"
          class={overline}
        >
          {m.festival_order()}
        </h3>
        <dl class="flex flex-col gap-xs text-body-sm">
          <div class="flex justify-between">
            <dt class="text-fg-muted">{m.festival_order_tickets()}</dt>
            <dd class="tabular-nums">{tickets}</dd>
          </div>
          <div class="flex items-baseline justify-between">
            <dt class="text-fg-muted">{m.festival_order_total()}</dt>
            <dd
              class="text-heading-xl tabular-nums"
              aria-live="polite"
            >
              {price(total)}
            </dd>
          </div>
        </dl>
        <a
          href="#checkout"
          class={button({ size: 'lg' })}
          aria-disabled={tickets === 0}
          >{m.festival_checkout()}</a
        >
        <p class="text-caption text-fg-muted">{m.festival_order_note()}</p>
      </aside>
    </section>

    <!-- Practical information -->
    <section
      id="info"
      aria-labelledby="info-title"
      class="{gutter} grid scroll-mt-5xl gap-xl border-t border-border py-4xl lg:grid-cols-2"
    >
      <div class="flex flex-col gap-xl">
        <h2
          id="info-title"
          class="text-heading-2xl uppercase md:text-display"
        >
          {m.festival_info()}
        </h2>
        <dl class="grid grid-cols-[auto_1fr] gap-x-xl gap-y-md text-body-sm">
          <dt class={overline}>{m.festival_info_site()}</dt>
          <dd>{m.festival_info_site_text()}</dd>
          <dt class={overline}>{m.festival_info_gates()}</dt>
          <dd>{m.festival_info_gates_text()}</dd>
          <dt class={overline}>{m.festival_info_access()}</dt>
          <dd>{m.festival_info_access_text()}</dd>
        </dl>
      </div>
      <Accordion.Root collapsible>
        {#each FAQ as item (item.id)}
          <Accordion.Item value={item.id}>
            <Accordion.ItemTrigger>
              {item.question()}
              <Accordion.ItemIndicator>
                <ChevronDownIcon />
              </Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent>
              <p class="pb-md">{item.answer()}</p>
            </Accordion.ItemContent>
          </Accordion.Item>
        {/each}
      </Accordion.Root>
    </section>
  </main>

  <footer class="border-t border-border">
    <div class="{gutter} grid gap-xl py-2xl md:grid-cols-2">
      <h2
        id="festival-newsletter"
        class="text-heading-lg text-balance"
      >
        {m.festival_newsletter()}
      </h2>
      <NewsletterForm labelledby="festival-newsletter" />
    </div>
    <p
      class="{gutter} flex justify-between gap-md border-t border-border py-sm text-caption text-fg-muted"
    >
      <span>{m.festival_copyright()}</span>
      <span>{dates}</span>
    </p>
  </footer>
</div>
