<script lang="ts">
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right'
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import MinusIcon from '@lucide/svelte/icons/minus'
  import PlusIcon from '@lucide/svelte/icons/plus'
  import XIcon from '@lucide/svelte/icons/x'

  import * as Dialog from '@guillaumecatel/svelte/components/dialog'
  import * as NumberInput from '@guillaumecatel/svelte/components/number-input'
  import * as Select from '@guillaumecatel/svelte/components/select'
  import * as Tabs from '@guillaumecatel/svelte/components/tabs'
  import { button, focusRing } from '@guillaumecatel/svelte/recipes'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../../translations/messages.js'
  import Artwork from '../shared/Artwork.svelte'
  import { date, pad, price } from '../shared/format'
  import ModeToggle from '../shared/ModeToggle.svelte'
  import {
    EXHIBITION,
    MEDIA,
    MUSEUM,
    mediumLabel,
    TICKETS,
    UPCOMING,
    WORKS,
    type Work,
  } from './data'

  let tab = $state('exhibitions')
  let medium = $state<string[]>([])
  let selected = $state<Work | null>(null)
  let open = $state(false)
  let opener: HTMLElement | null = null
  let quantities = $state<Record<string, number>>({ adult: 1 })

  const collection = Select.createListCollection({
    items: MEDIA.map((item) => ({ value: item.id, label: item.label() })),
  })

  const visible = $derived(
    medium.length === 0
      ? WORKS
      : WORKS.filter((work) => medium.includes(work.medium)),
  )
  const tickets = $derived(
    TICKETS.reduce((sum, ticket) => sum + (quantities[ticket.id] ?? 0), 0),
  )
  const total = $derived(
    TICKETS.reduce(
      (sum, ticket) => sum + (quantities[ticket.id] ?? 0) * ticket.price,
      0,
    ),
  )

  const span = (start: string, end: string) =>
    `${date(start, { day: 'numeric', month: 'short' })} — ${date(end, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })}`

  const show = (work: Work, event: MouseEvent) => {
    opener = event.currentTarget as HTMLElement
    selected = work
    open = true
  }

  const overline = 'text-overline text-fg-muted'
  const gutter = 'px-lg md:px-xl'
</script>

<div class="flex min-h-dvh flex-col bg-bg-canvas text-fg">
  <header
    class="{gutter} flex items-center justify-between gap-md border-b border-border py-md"
  >
    <a
      href="/"
      class="text-label-lg {focusRing}"
      >{MUSEUM.name}</a
    >
    <p class="hidden {overline} md:block">{m.museum_open_today()}</p>
    <ModeToggle />
  </header>

  <main class="flex-1">
    <Tabs.Root bind:value={tab}>
      <div class="{gutter} border-b border-border">
        <Tabs.List aria-label={m.museum_sections()}>
          <Tabs.Trigger value="exhibitions"
            >{m.museum_tab_exhibitions()}</Tabs.Trigger
          >
          <Tabs.Trigger value="collection">
            {m.museum_tab_collection()}
            <span class="text-fg-muted tabular-nums">({WORKS.length})</span>
          </Tabs.Trigger>
          <Tabs.Trigger value="visit">{m.museum_tab_visit()}</Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>
      </div>

      <!-- Exhibitions -->
      <Tabs.Content
        value="exhibitions"
        class="flex flex-col"
      >
        <article
          aria-labelledby="exhibition-title"
          class="{gutter} grid gap-xl py-xl lg:grid-cols-2"
        >
          <div class="flex flex-col gap-lg">
            <p class={overline}>
              {m.museum_now_showing()} — {EXHIBITION.room()}
            </p>
            <h1
              id="exhibition-title"
              class="text-display text-balance md:text-display-lg"
            >
              {EXHIBITION.title}
            </h1>
            <p class="text-heading-sm text-fg-muted tabular-nums">
              {span(EXHIBITION.start, EXHIBITION.end)}
            </p>
            <p class="max-w-layout-prose text-body-lg">{EXHIBITION.text()}</p>
            <div class="mt-auto flex flex-wrap gap-sm">
              <button
                type="button"
                class={button({ size: 'lg' })}
                onclick={() => (tab = 'visit')}
              >
                {m.museum_book()}
                <ArrowRightIcon />
              </button>
              <button
                type="button"
                class={button({
                  size: 'lg',
                  variant: 'outline',
                  tone: 'neutral',
                })}
                onclick={() => (tab = 'collection')}
              >
                {m.museum_explore()}
              </button>
            </div>
          </div>
          <Artwork
            seed={EXHIBITION.seed}
            kind={EXHIBITION.kind}
            label={m.museum_exhibition_image({ title: EXHIBITION.title })}
            class="aspect-4/5 w-full"
            ratio={4 / 5}
          />
        </article>

        <section
          aria-labelledby="upcoming-title"
          class="{gutter} flex flex-col gap-md border-t border-border py-xl"
        >
          <h2
            id="upcoming-title"
            class={overline}
          >
            {m.museum_upcoming()}
          </h2>
          <ol class="flex flex-col">
            {#each UPCOMING as item, index (item.title)}
              <li
                class="grid gap-xs border-b border-border py-md md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-lg"
              >
                <span class="text-caption text-fg-subtle tabular-nums"
                  >{pad(index + 2, 2)}</span
                >
                <h3 class="text-heading-xl md:text-heading-2xl">
                  {item.title}
                </h3>
                <p class="text-body-sm text-fg-muted tabular-nums">
                  {span(item.start, item.end)} · {item.room()}
                </p>
              </li>
            {/each}
          </ol>
        </section>
      </Tabs.Content>

      <!-- Collection -->
      <Tabs.Content
        value="collection"
        class="{gutter} flex flex-col gap-xl py-xl"
      >
        <div class="flex flex-wrap items-end justify-between gap-md">
          <h2 class="text-display">
            {m.museum_tab_collection()}
            <span class="text-fg-muted tabular-nums">({visible.length})</span>
          </h2>
          <Select.Root
            {collection}
            bind:value={medium}
            multiple
            size="sm"
            class="w-full sm:w-layout-xs"
          >
            <Select.Label>{m.museum_filter_medium()}</Select.Label>
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText placeholder={m.museum_all_media()} />
                <Select.Indicator aria-hidden="true"
                  ><ChevronDownIcon /></Select.Indicator
                >
              </Select.Trigger>
              <Select.ClearTrigger aria-label={m.museum_clear_filter()}
                ><XIcon /></Select.ClearTrigger
              >
            </Select.Control>
            <Portal.Root>
              <Select.Positioner>
                <Select.Content>
                  {#each collection.items as item (item.value)}
                    <Select.Item {item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                      <Select.ItemIndicator aria-hidden="true"
                        ><CheckIcon /></Select.ItemIndicator
                      >
                    </Select.Item>
                  {/each}
                </Select.Content>
              </Select.Positioner>
            </Portal.Root>
            <Select.HiddenSelect />
          </Select.Root>
        </div>

        <ul
          class="grid grid-cols-2 gap-x-md gap-y-xl md:grid-cols-3 xl:grid-cols-4"
          aria-label={m.museum_results({ count: visible.length })}
        >
          {#each visible as work (work.id)}
            <li>
              <button
                type="button"
                class="group flex w-full flex-col gap-sm text-start {focusRing}"
                aria-haspopup="dialog"
                onclick={(event) => show(work, event)}
              >
                <Artwork
                  seed={work.seed}
                  kind={work.kind}
                  ratio={4 / 5}
                  class="aspect-4/5 w-full transition-control group-hover:opacity-80"
                />
                <span class="flex flex-col">
                  <span
                    class="text-body-md underline-offset-4 group-hover:underline"
                    >{work.title}</span
                  >
                  <span class="text-body-sm text-fg-muted"
                    >{work.artist}, {work.year}</span
                  >
                </span>
              </button>
            </li>
          {/each}
        </ul>
      </Tabs.Content>

      <!-- Visit -->
      <Tabs.Content
        value="visit"
        class="{gutter} grid gap-2xl py-xl lg:grid-cols-2"
      >
        <div class="flex flex-col gap-xl">
          <h2 class="text-display">{m.museum_plan_visit()}</h2>
          <dl class="grid grid-cols-[auto_1fr] gap-x-lg text-body-md">
            <dt class="border-t border-border py-sm {overline}">
              {m.museum_hours()}
            </dt>
            <dd class="border-t border-border py-sm">
              {m.museum_hours_value()}
            </dd>
            <dt class="border-t border-border py-sm {overline}">
              {m.museum_late()}
            </dt>
            <dd class="border-t border-border py-sm">
              {m.museum_late_value()}
            </dd>
            <dt class="border-t border-border py-sm {overline}">
              {m.museum_address()}
            </dt>
            <dd class="border-t border-border py-sm">
              {m.museum_address_value()}
            </dd>
            <dt class="border-y border-border py-sm {overline}">
              {m.museum_access()}
            </dt>
            <dd class="border-y border-border py-sm">
              {m.museum_access_value()}
            </dd>
          </dl>
        </div>

        <section
          aria-labelledby="tickets-title"
          class="flex flex-col gap-md border border-border p-lg"
        >
          <h2
            id="tickets-title"
            class={overline}
          >
            {m.museum_tickets()}
          </h2>
          <ul class="flex flex-col">
            {#each TICKETS as ticket (ticket.id)}
              <li
                class="grid grid-cols-2 items-center gap-md border-b border-border py-sm"
              >
                <span class="flex flex-col">
                  <span class="text-body-md">{ticket.label()}</span>
                  <span class="text-body-sm text-fg-muted tabular-nums">
                    {ticket.price === 0 ? m.museum_free() : price(ticket.price)}
                  </span>
                </span>
                <NumberInput.Root
                  size="sm"
                  min={0}
                  max={10}
                  value={String(quantities[ticket.id] ?? 0)}
                  onValueChange={(details) => {
                    quantities[ticket.id] = Number.isNaN(details.valueAsNumber)
                      ? 0
                      : details.valueAsNumber
                  }}
                >
                  <NumberInput.Label class="sr-only"
                    >{m.museum_quantity({
                      ticket: ticket.label(),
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
          <dl class="flex flex-col gap-xs text-body-sm">
            <div class="flex justify-between">
              <dt class="text-fg-muted">{m.museum_ticket_count()}</dt>
              <dd class="tabular-nums">{tickets}</dd>
            </div>
            <div class="flex items-baseline justify-between">
              <dt class="text-fg-muted">{m.museum_total()}</dt>
              <dd class="text-heading-lg tabular-nums">{price(total)}</dd>
            </div>
          </dl>
          <a
            href="#checkout"
            class="{button({ size: 'lg' })} w-full"
            aria-disabled={tickets === 0}
          >
            {m.museum_checkout()}
          </a>
        </section>
      </Tabs.Content>
    </Tabs.Root>
  </main>

  <footer
    class="{gutter} flex flex-wrap justify-between gap-md border-t border-border py-sm text-caption text-fg-muted"
  >
    <p>{m.museum_copyright()}</p>
    <p>{m.museum_fictional()}</p>
  </footer>
</div>

<Dialog.Root
  bind:open
  size="lg"
  finalFocusEl={() => opener}
>
  <Portal.Root>
    <Dialog.Backdrop />
    <Dialog.Positioner>
      <Dialog.Content>
        {#if selected}
          <div class="grid gap-lg md:grid-cols-2">
            <Artwork
              seed={selected.seed}
              kind={selected.kind}
              ratio={4 / 5}
              label={m.museum_work_image({
                title: selected.title,
                artist: selected.artist,
              })}
              class="aspect-4/5 w-full"
            />
            <div class="flex flex-col gap-md">
              <div class="flex flex-col gap-xs">
                <p class={overline}>{selected.accession}</p>
                <Dialog.Title>{selected.title}</Dialog.Title>
                <Dialog.Description>
                  {selected.artist}, {selected.year}
                </Dialog.Description>
              </div>
              <dl class="grid grid-cols-[auto_1fr] gap-x-md text-body-sm">
                <dt class="border-t border-border py-xs {overline}">
                  {m.museum_medium()}
                </dt>
                <dd class="border-t border-border py-xs">
                  {mediumLabel(selected.medium)}
                </dd>
                <dt class="border-t border-border py-xs {overline}">
                  {m.museum_dimensions()}
                </dt>
                <dd class="border-t border-border py-xs tabular-nums">
                  {m.museum_dimensions_value({ size: selected.dimensions })}
                </dd>
                <dt class="border-y border-border py-xs {overline}">
                  {m.museum_location()}
                </dt>
                <dd class="border-y border-border py-xs">
                  {m.museum_room({ room: selected.room })}
                </dd>
              </dl>
            </div>
          </div>
        {/if}
        <Dialog.CloseTrigger aria-label={m.common_close()}
          ><XIcon /></Dialog.CloseTrigger
        >
      </Dialog.Content>
    </Dialog.Positioner>
  </Portal.Root>
</Dialog.Root>
