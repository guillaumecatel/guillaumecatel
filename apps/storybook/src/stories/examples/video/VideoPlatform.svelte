<script lang="ts">
  import MaximizeIcon from '@lucide/svelte/icons/maximize'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import PlusIcon from '@lucide/svelte/icons/plus'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'

  import { focusRing } from '@guillaumecatel/recipes/shared'
  import * as Avatar from '@guillaumecatel/svelte/components/avatar'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Field from '@guillaumecatel/svelte/components/field'
  import * as Slider from '@guillaumecatel/svelte/components/slider'
  import * as Toggle from '@guillaumecatel/svelte/components/toggle'
  import * as ToggleGroup from '@guillaumecatel/svelte/components/toggle-group'

  import { m } from '../../../translations/messages.js'
  import Artwork from '../shared/Artwork.svelte'
  import { ago, compact, duration } from '../shared/format'
  import ModeToggle from '../shared/ModeToggle.svelte'
  import { CATEGORIES, FEATURED, PLATFORM, VIDEOS, type Video } from './data'

  let playing = $state(false)
  let muted = $state(false)
  let subscribed = $state(false)
  let position = $state([32])
  let category = $state<string[]>(['all'])

  const upNext = VIDEOS.filter((video) => video.category === FEATURED.category)
  const visible = $derived(
    category[0] === 'all'
      ? VIDEOS
      : VIDEOS.filter((video) => video.category === category[0]),
  )

  const initials = (name: string) =>
    name
      .split(' ')
      .filter((word) => /\w/.test(word))
      .map((word) => word[0])
      .join('')
      .slice(0, 2)

  const meta = (video: Video) =>
    `${m.video_views({ views: compact(video.views) })} · ${ago(video.age)}`
</script>

{#snippet thumbnail(video: Video, size: string)}
  <span class="relative block {size}">
    <Artwork
      seed={video.seed}
      kind={video.kind}
      ratio={16 / 9}
      class="aspect-video w-full"
    />
    <span
      class="absolute end-xs bottom-xs bg-neutral-solid px-2xs text-label-sm text-neutral-on-solid tabular-nums"
      >{duration(video.length)}</span
    >
  </span>
{/snippet}

<div class="flex min-h-dvh flex-col bg-bg-canvas text-fg">
  <header
    class="sticky top-0 z-(--ds-z-sticky) flex items-center gap-md border-b border-border bg-bg-canvas px-lg py-sm"
  >
    <a
      href="/"
      class="text-heading-sm {focusRing}"
      >{PLATFORM.name}</a
    >
    <search class="mx-auto hidden w-full max-w-layout-lg md:block">
      <form onsubmit={(event) => event.preventDefault()}>
        <Field.Root>
          <Field.Label class="sr-only">{m.common_search()}</Field.Label>
          <Field.Input
            type="search"
            placeholder={m.video_search_placeholder()}
          />
        </Field.Root>
      </form>
    </search>
    <div class="ms-auto flex items-center gap-xs md:ms-0">
      <ModeToggle />
      <Button.Root
        variant="outline"
        tone="neutral"
        size="sm"
      >
        <PlusIcon />
        {m.video_upload()}
      </Button.Root>
      <a
        href="#account"
        class="rounded-full {focusRing}"
      >
        <span class="sr-only">{m.video_account()}</span>
        <Avatar.Root size="sm">
          <Avatar.Fallback>{m.common_user_initials()}</Avatar.Fallback>
        </Avatar.Root>
      </a>
    </div>
  </header>

  <main class="flex flex-col gap-2xl px-lg py-lg">
    <div class="grid gap-xl lg:grid-cols-[1fr_var(--ds-layout-width-sm)]">
      <!-- Player -->
      <article
        aria-labelledby="video-title"
        class="flex min-w-0 flex-col gap-md"
      >
        <div class="flex flex-col">
          <Artwork
            seed={FEATURED.seed}
            kind={FEATURED.kind}
            ratio={16 / 9}
            label={FEATURED.title}
            class="aspect-video w-full"
          />
          <fieldset
            class="flex min-w-0 items-center gap-sm border border-t-0 border-border px-sm py-xs"
            aria-label={m.video_controls()}
          >
            <Button.Root
              variant="ghost"
              tone="neutral"
              size="sm"
              iconOnly
              aria-label={playing ? m.common_pause() : m.common_play()}
              onclick={() => (playing = !playing)}
            >
              {#if playing}
                <PauseIcon />
              {:else}
                <PlayIcon />
              {/if}
            </Button.Root>
            <span class="text-caption text-fg-muted tabular-nums">
              {duration(((position[0] ?? 0) / 100) * FEATURED.length)} /
              {duration(FEATURED.length)}
            </span>
            <Slider.Root
              size="sm"
              value={position}
              aria-label={[m.audio_seek()]}
              class="flex-1"
              onValueChange={(details) => (position = details.value)}
            >
              <Slider.Control>
                <Slider.Track>
                  <Slider.Range />
                </Slider.Track>
                <Slider.Thumb index={0}>
                  <Slider.HiddenInput />
                </Slider.Thumb>
              </Slider.Control>
            </Slider.Root>
            <Toggle.Root
              size="sm"
              bind:pressed={muted}
              aria-label={m.video_mute()}
            >
              {#if muted}
                <VolumeXIcon />
              {:else}
                <Volume2Icon />
              {/if}
            </Toggle.Root>
            <Button.Root
              variant="ghost"
              tone="neutral"
              size="sm"
              iconOnly
              aria-label={m.video_fullscreen()}
              ><MaximizeIcon /></Button.Root
            >
          </fieldset>
        </div>

        <h1
          id="video-title"
          class="text-heading-lg text-balance"
        >
          {FEATURED.title}
        </h1>
        <div
          class="flex flex-wrap items-center justify-between gap-md border-b border-border pb-md"
        >
          <div class="flex items-center gap-sm">
            <Avatar.Root aria-hidden="true">
              <Avatar.Fallback>{initials(FEATURED.channel)}</Avatar.Fallback>
            </Avatar.Root>
            <p class="flex flex-col">
              <span class="text-body-sm">{FEATURED.channel}</span>
              <span class="text-caption text-fg-muted">
                {m.video_subscribers({ count: compact(FEATURED.subscribers) })}
              </span>
            </p>
            <Button.Root
              size="sm"
              variant={subscribed ? 'subtle' : 'solid'}
              tone={subscribed ? 'neutral' : 'action'}
              aria-pressed={subscribed}
              onclick={() => (subscribed = !subscribed)}
            >
              {subscribed ? m.video_subscribed() : m.video_subscribe()}
            </Button.Root>
          </div>
          <p class="text-overline text-fg-muted">{meta(FEATURED)}</p>
        </div>
        <p class="max-w-layout-prose text-body-md text-fg-muted">
          {FEATURED.description()}
        </p>
      </article>

      <!-- Up next -->
      <aside
        aria-labelledby="up-next-title"
        class="flex flex-col gap-md"
      >
        <h2
          id="up-next-title"
          class="text-overline text-fg-muted"
        >
          {m.video_up_next()}
        </h2>
        <ol class="flex flex-col gap-md">
          {#each upNext as video (video.id)}
            <li>
              <a
                href="#{video.id}"
                class="group grid grid-cols-[2fr_3fr] gap-sm {focusRing}"
              >
                {@render thumbnail(video, '')}
                <span class="flex min-w-0 flex-col gap-3xs">
                  <span
                    class="line-clamp-2 text-body-sm underline-offset-4 group-hover:underline"
                    >{video.title}</span
                  >
                  <span class="text-caption text-fg-muted"
                    >{video.channel}</span
                  >
                  <span class="text-caption text-fg-muted">{meta(video)}</span>
                </span>
              </a>
            </li>
          {/each}
        </ol>
      </aside>
    </div>

    <!-- Browse -->
    <section
      aria-labelledby="browse-title"
      class="flex flex-col gap-lg border-t border-border pt-lg"
    >
      <div class="flex flex-wrap items-center justify-between gap-md">
        <h2
          id="browse-title"
          class="text-heading-md"
        >
          {m.video_browse()}
          <span class="text-fg-muted tabular-nums">({visible.length})</span>
        </h2>
        <ToggleGroup.Root
          size="sm"
          bind:value={category}
          deselectable={false}
          aria-label={m.video_categories()}
        >
          <ToggleGroup.Item value="all"
            >{m.video_category_all()}</ToggleGroup.Item
          >
          {#each CATEGORIES as item (item.id)}
            <ToggleGroup.Item value={item.id}>{item.label()}</ToggleGroup.Item>
          {/each}
        </ToggleGroup.Root>
      </div>
      <ul
        class="grid gap-x-md gap-y-xl sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        aria-label={m.video_results({ count: visible.length })}
      >
        {#each visible as video (video.id)}
          <li>
            <a
              href="#{video.id}"
              class="group flex flex-col gap-sm {focusRing}"
            >
              {@render thumbnail(video, 'w-full')}
              <span class="flex gap-sm">
                <Avatar.Root
                  size="sm"
                  aria-hidden="true"
                >
                  <Avatar.Fallback>{initials(video.channel)}</Avatar.Fallback>
                </Avatar.Root>
                <span class="flex min-w-0 flex-col gap-3xs">
                  <span
                    class="text-body-sm underline-offset-4 group-hover:underline"
                    >{video.title}</span
                  >
                  <span class="text-caption text-fg-muted"
                    >{video.channel} · {meta(video)}</span
                  >
                </span>
              </span>
            </a>
          </li>
        {/each}
      </ul>
    </section>
  </main>
</div>
