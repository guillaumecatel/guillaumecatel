<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { button, focusRing } from '@guillaumecatel/recipes/shared'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as SegmentGroup from '@guillaumecatel/svelte/components/segment-group'

  import { m } from '../../../translations/messages.js'
  import Artwork from '../shared/Artwork.svelte'
  import { date, duration, pad, price } from '../shared/format'
  import NewsletterForm from '../shared/NewsletterForm.svelte'
  import {
    ARTISTS,
    EVENTS,
    FORMATS,
    formatLabel,
    LABEL,
    LATEST,
    RELEASES,
  } from './data'

  let format = $state<string | null>('all')
  let playing = $state<string | null>(null)

  const visible = $derived(
    format === 'all' || !format
      ? RELEASES
      : RELEASES.filter((release) =>
          release.formats.includes(format as 'vinyl' | 'digital'),
        ),
  )

  const gutter = 'px-lg md:px-xl'
  const overline = 'text-overline text-fg-muted'
  const link = `rounded-element-sm text-label-sm transition-control hover:text-fg-muted ${focusRing}`
</script>

<!-- A label of the night: the page is a nested dark mode root. -->
<div
  data-mode="dark"
  class="min-h-dvh bg-bg-canvas text-fg"
>
  <header
    class="{gutter} flex items-center justify-between gap-md border-b border-border py-md"
  >
    <a
      href="/"
      class="text-label-lg {focusRing}"
      >{LABEL.name}</a
    >
    <nav aria-label={m.label_nav()}>
      <ul class="flex gap-lg">
        <li>
          <a
            href="#releases"
            class={link}
            >{m.label_releases()}</a
          >
        </li>
        <li class="hidden sm:block">
          <a
            href="#artists"
            class={link}
            >{m.label_artists()}</a
          >
        </li>
        <li>
          <a
            href="#events"
            class={link}
            >{m.label_events()}</a
          >
        </li>
      </ul>
    </nav>
  </header>

  <main>
    <!-- Latest release -->
    <section
      aria-labelledby="latest-title"
      class="{gutter} grid gap-xl py-xl lg:grid-cols-[3fr_2fr]"
    >
      <Artwork
        seed={LATEST.seed}
        kind={LATEST.kind}
        label={m.label_cover({ title: LATEST.title, artist: LATEST.artist })}
        class="aspect-square w-full lg:aspect-auto lg:h-full"
      />
      <div class="flex flex-col gap-xl lg:py-xl">
        <div class="flex flex-col gap-sm">
          <p class={overline}>{m.label_latest()} — {LATEST.catalog}</p>
          <h1
            id="latest-title"
            class="text-display uppercase md:text-display-lg"
          >
            {LATEST.title}
          </h1>
          <p class="text-heading-sm text-fg-muted">
            {LATEST.artist} · {LATEST.year}
          </p>
        </div>
        <ol
          class="flex flex-col border-t border-border"
          aria-label={m.label_tracklist()}
        >
          {#each LATEST.tracks as track, index (track.title)}
            <li
              class="flex items-center gap-md border-b border-border py-xs text-body-sm"
            >
              <span class="text-caption text-fg-subtle tabular-nums"
                >{pad(index + 1, 2)}</span
              >
              <span class="flex-1">{track.title}</span>
              <span class="text-fg-muted tabular-nums"
                >{duration(track.length)}</span
              >
              <Button.Root
                variant="ghost"
                tone="neutral"
                size="sm"
                iconOnly
                aria-pressed={playing === track.title}
                aria-label={m.audio_play_track({ title: track.title })}
                onclick={() =>
                  (playing = playing === track.title ? null : track.title)}
              >
                {#if playing === track.title}
                  <PauseIcon />
                {:else}
                  <PlayIcon />
                {/if}
              </Button.Root>
            </li>
          {/each}
        </ol>
        <div class="mt-auto flex flex-wrap items-center gap-sm">
          <a
            href="#buy"
            class={button({ size: 'lg' })}
          >
            {m.label_buy_vinyl({ price: price(LATEST.price) })}
          </a>
          <a
            href="#stream"
            class={button({ size: 'lg', variant: 'outline', tone: 'neutral' })}
          >
            {m.label_stream()}
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>
    </section>

    <!-- Manifesto -->
    <section
      aria-labelledby="manifesto-title"
      class="{gutter} grid gap-lg border-t border-border py-4xl md:grid-cols-4"
    >
      <h2
        id="manifesto-title"
        class={overline}
      >
        {m.label_about()}
      </h2>
      <p class="text-heading-xl text-balance md:col-span-3 md:text-display">
        {m.label_manifesto()}
      </p>
    </section>

    <!-- Catalogue -->
    <section
      id="releases"
      aria-labelledby="releases-title"
      class="{gutter} flex flex-col gap-xl border-t border-border py-xl"
    >
      <div class="flex flex-wrap items-center justify-between gap-md">
        <h2
          id="releases-title"
          class="text-label-md"
        >
          {m.label_catalogue()}
          <span class="text-fg-muted tabular-nums">({visible.length})</span>
        </h2>
        <SegmentGroup.Root
          size="sm"
          orientation="horizontal"
          bind:value={format}
        >
          <SegmentGroup.Label class="sr-only"
            >{m.label_format()}</SegmentGroup.Label
          >
          <SegmentGroup.Indicator />
          {#each FORMATS as item (item.id)}
            <SegmentGroup.Item value={item.id}>
              <SegmentGroup.ItemText>{item.label()}</SegmentGroup.ItemText>
              <SegmentGroup.ItemControl />
              <SegmentGroup.ItemHiddenInput />
            </SegmentGroup.Item>
          {/each}
        </SegmentGroup.Root>
      </div>
      <ul
        class="grid grid-cols-2 gap-x-md gap-y-xl md:grid-cols-4"
        aria-label={m.label_releases()}
      >
        {#each visible as release (release.catalog)}
          <li class="flex flex-col gap-sm">
            <Artwork
              seed={release.seed}
              kind={release.kind}
              class="aspect-square w-full"
            />
            <div class="flex flex-col">
              <p class={overline}>{release.catalog}</p>
              <h3 class="text-body-md">{release.title}</h3>
              <p class="text-body-sm text-fg-muted">
                {release.artist} · {release.formats.map(formatLabel).join(', ')}
              </p>
            </div>
          </li>
        {/each}
      </ul>
    </section>

    <!-- Roster -->
    <section
      id="artists"
      aria-labelledby="artists-title"
      class="{gutter} grid gap-lg border-t border-border py-xl md:grid-cols-4"
    >
      <h2
        id="artists-title"
        class="text-label-md"
      >
        {m.label_artists()}
      </h2>
      <ul class="flex flex-col md:col-span-3">
        {#each ARTISTS as artist (artist.name)}
          <li>
            <a
              href="#{artist.name.toLowerCase().replaceAll(' ', '-')}"
              class="group flex items-baseline justify-between gap-md border-b border-border py-xs {focusRing}"
            >
              <span
                class="text-heading-xl uppercase underline-offset-8 group-hover:underline md:text-heading-2xl"
                >{artist.name}</span
              >
              <span class={overline}>{artist.city}</span>
            </a>
          </li>
        {/each}
      </ul>
    </section>

    <!-- Events -->
    <section
      id="events"
      aria-labelledby="events-title"
      class="{gutter} flex flex-col gap-lg border-t border-border py-xl"
    >
      <h2
        id="events-title"
        class="text-label-md"
      >
        {m.label_events()}
      </h2>
      <table class="w-full text-body-sm">
        <thead>
          <tr class="border-b border-border">
            <th
              scope="col"
              class="py-xs text-start text-overline text-fg-muted"
            >
              {m.label_col_date()}
            </th>
            <th
              scope="col"
              class="py-xs text-start text-overline text-fg-muted"
            >
              {m.label_col_city()}
            </th>
            <th
              scope="col"
              class="hidden py-xs text-start text-overline text-fg-muted md:table-cell"
            >
              {m.label_col_lineup()}
            </th>
            <th
              scope="col"
              class="py-xs text-end text-overline text-fg-muted"
            >
              <span class="sr-only">{m.label_col_tickets()}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {#each EVENTS as event (event.date)}
            <tr class="border-b border-border">
              <td class="py-sm tabular-nums">
                {date(event.date, { day: '2-digit', month: 'short' })}
              </td>
              <th
                scope="row"
                class="py-sm text-start text-body-sm"
              >
                {event.city}
                <span class="text-fg-muted">— {event.venue}</span>
              </th>
              <td class="hidden py-sm text-fg-muted md:table-cell">
                {event.artists}
              </td>
              <td class="py-sm text-end">
                {#if event.soldOut}
                  <span class="text-label-sm text-fg-muted"
                    >{m.label_sold_out()}</span
                  >
                {:else}
                  <a
                    href="#tickets-{event.date}"
                    class={button({
                      size: 'sm',
                      variant: 'outline',
                      tone: 'neutral',
                    })}
                    aria-label={m.label_tickets_for({ city: event.city })}
                    >{m.label_col_tickets()}</a
                  >
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </section>
  </main>

  <footer class="border-t border-border">
    <div class="{gutter} grid gap-xl py-2xl md:grid-cols-2">
      <h2
        id="label-newsletter"
        class="text-heading-lg text-balance uppercase"
      >
        {m.label_newsletter()}
      </h2>
      <NewsletterForm labelledby="label-newsletter" />
    </div>
    <p class="{gutter} border-t border-border py-sm text-caption text-fg-muted">
      {m.label_copyright()}
    </p>
  </footer>
</div>
