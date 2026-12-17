<script lang="ts">
  import { revealText } from '@guillaumecatel/motion/text'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as MediaPlayer from '@guillaumecatel/svelte/components/media-player'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Container from '@guillaumecatel/svelte/layout/container'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import RepeatIcon from '@lucide/svelte/icons/repeat'
  import Repeat1Icon from '@lucide/svelte/icons/repeat-1'
  import ShuffleIcon from '@lucide/svelte/icons/shuffle'
  import SkipBackIcon from '@lucide/svelte/icons/skip-back'
  import SkipForwardIcon from '@lucide/svelte/icons/skip-forward'

  import { onMount, untrack } from 'svelte'

  import { resized } from '#/lib/images'
  import { enterView } from '#/lib/player/opening'
  import { back } from '#/lib/player/position.svelte'
  import { navigateFromPlayer } from '#/lib/player/track-route'
  import {
    cycleRepeat,
    next,
    player,
    type Track,
    togglePlaying,
    toggleShuffle,
  } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import Hint from './Hint.svelte'
  import LikeButton from './LikeButton.svelte'
  import Vinyl from './Vinyl.svelte'

  /**
   * The player opened in full: the page of its track (`/track/:id`). Used
   * twice by `PlayerBar`, in the same drawer: opened from the bar (the URL
   * replaced in the browser), and rendered by the server when the address
   * is loaded (shared, reloaded). Inside `Player` (`MediaPlayer.Root`).
   *
   * Minimal: the cover, blurred, over the whole viewport; a record turning
   * while the track plays; its title and artist, the progress and the
   * controls.
   */
  interface Props {
    track: Track
    /** Its close button, for the drawer to focus it. */
    closeButton?: HTMLButtonElement | null
    /** Rendered by the server, already open: it does not come into view. */
    served?: boolean
    /** The liked tracks, as the server rendered them. */
    liked?: readonly string[]
    onclose: () => void
  }

  let {
    track,
    closeButton = $bindable(null),
    served = false,
    liked = [],
    onclose,
  }: Props = $props()

  /** Its messages, each named in full so the bundle keeps only these. */
  const MESSAGES = {
    close: m['examples.music-streaming-app.player.close'],
    now_playing: m['examples.music-streaming-app.player.now_playing'],
    previous: m['examples.music-streaming-app.player.previous'],
    next: m['examples.music-streaming-app.player.next'],
    shuffle: m['examples.music-streaming-app.player.shuffle'],
    repeat_off: m['examples.music-streaming-app.player.repeat_off'],
    repeat_all: m['examples.music-streaming-app.player.repeat_all'],
    repeat_one: m['examples.music-streaming-app.player.repeat_one'],
  }
  const t = (key: keyof typeof MESSAGES) => MESSAGES[key]()

  /*
   * The backdrop: the cover fills the view, blurred and veiled by the
   * canvas so the text keeps its contrast in every mode. No component
   * blurs a background: inline styles, from tokens.
   */
  const backdrop = $derived(
    `flex: 1; background: center / cover no-repeat url("${resized(track.cover, 320)}")`,
  )
  const veil = [
    'flex: 1',
    'backdrop-filter: blur(var(--ds-space-5xl)) saturate(1.4)',
    'background-color: color-mix(in oklab, var(--ds-color-bg-canvas) 72%, transparent)',
  ].join('; ')

  /** Opened from the bar: the record, the title, then the controls. */
  let view = $state<HTMLElement | null>(null)
  onMount(() => {
    if (!view || served) return
    const motion = enterView(view)
    return () => motion?.revert()
  })

  /*
   * The next track: its title comes word by word. Not the first one, which comes
   * with the player.
   */
  let title = $state<HTMLHeadingElement | null>(null)
  let shown = untrack(() => track.id)
  $effect(() => {
    if (!title || track.id === shown) return
    shown = track.id
    const motion = revealText(title)
    return () => motion.revert()
  })

  const artistHref = $derived(
    track.artistId ? localizeHref(`/artist/${track.artistId}`) : null,
  )
</script>

<Stack.Root
  bind:ref={view}
  gap="none"
  style={backdrop}
>
  <!-- The content in the middle of the view, when it is taller than it. -->
  <Stack.Root
    gap="none"
    justify="center"
    style={veil}
  >
    <Container.Root width="prose">
      <Box.Root paddingY="lg">
        <Stack.Root gap="xl">
          <Inline.Root
            justify="between"
            wrap={false}
          >
            <Hint label={t('close')}>
              {#snippet children(props)}
                <Button.Root
                  {...props({ onclick: onclose })}
                  bind:ref={closeButton}
                  variant="ghost"
                  tone="neutral"
                  iconOnly
                  aria-label={t('close')}
                >
                  <ChevronDownIcon />
                </Button.Root>
              {/snippet}
            </Hint>
            <Text.Root
              variant="label-md"
              tone="muted"
            >
              {t('now_playing')}
            </Text.Root>
            <LikeButton
              {track}
              initial={liked}
              size="md"
            />
          </Inline.Root>

          <!-- As wide as the column, but never taller than half the view. -->
          <Box.Root
            data-enter="record"
            style="width: min(100%, 50dvh); margin-inline: auto"
          >
            <Vinyl
              cover={track.cover}
              playing={$player.playing}
            />
          </Box.Root>

          <Stack.Root
            data-enter="title"
            gap="2xs"
            align="center"
            style="text-align: center"
          >
            <Heading.Root
              bind:ref={title}
              level={1}
              size="lg"
            >
              {track.title}
            </Heading.Root>
            <Text.Root tone="muted">
              {#if artistHref}
                <Link.Root
                  href={artistHref}
                  tone="muted"
                  underline="hover"
                  onclick={(event) => {
                    event.preventDefault()
                    navigateFromPlayer(artistHref)
                  }}
                >
                  {track.description}
                </Link.Root>
              {:else}
                {track.description}
              {/if}
            </Text.Root>
          </Stack.Root>

          <Stack.Root
            data-enter="controls"
            gap="sm"
          >
            <MediaPlayer.Controls>
              <MediaPlayer.Time />
              <MediaPlayer.Seek />
              <MediaPlayer.Time type="remaining" />
            </MediaPlayer.Controls>

            <Inline.Root
              dir="ltr"
              justify="center"
              gap="sm"
              wrap={false}
            >
              <Hint label={t('shuffle')}>
                {#snippet children(props)}
                  <Button.Root
                    {...props({ onclick: toggleShuffle })}
                    variant={$player.shuffle ? 'subtle' : 'ghost'}
                    tone="neutral"
                    iconOnly
                    aria-label={t('shuffle')}
                    aria-pressed={$player.shuffle}
                  >
                    <ShuffleIcon />
                  </Button.Root>
                {/snippet}
              </Hint>
              <Hint label={t('previous')}>
                {#snippet children(props)}
                  <Button.Root
                    {...props({ onclick: back })}
                    variant="ghost"
                    tone="neutral"
                    size="lg"
                    iconOnly
                    aria-label={t('previous')}
                  >
                    <SkipBackIcon fill="currentColor" />
                  </Button.Root>
                {/snippet}
              </Hint>
              <Button.Root
                size="lg"
                iconOnly
                aria-label={$player.playing
                  ? m['examples.music-streaming-app.player.controls.pause']()
                  : m['examples.music-streaming-app.player.controls.play']()}
                onclick={togglePlaying}
              >
                <Swap.Root swap={$player.playing}>
                  <Swap.Indicator type="on">
                    <PauseIcon fill="currentColor" />
                  </Swap.Indicator>
                  <Swap.Indicator type="off">
                    <PlayIcon fill="currentColor" />
                  </Swap.Indicator>
                </Swap.Root>
              </Button.Root>
              <Hint label={t('next')}>
                {#snippet children(props)}
                  <Button.Root
                    {...props({ onclick: next })}
                    variant="ghost"
                    tone="neutral"
                    size="lg"
                    iconOnly
                    aria-label={t('next')}
                    disabled={$player.queue.length === 0 &&
                      $player.repeat !== 'all'}
                  >
                    <SkipForwardIcon fill="currentColor" />
                  </Button.Root>
                {/snippet}
              </Hint>
              <Hint label={t(`repeat_${$player.repeat}`)}>
                {#snippet children(props)}
                  <Button.Root
                    {...props({ onclick: cycleRepeat })}
                    variant={$player.repeat === 'off' ? 'ghost' : 'subtle'}
                    tone="neutral"
                    iconOnly
                    aria-label={t(`repeat_${$player.repeat}`)}
                    aria-pressed={$player.repeat !== 'off'}
                  >
                    <Swap.Root swap={$player.repeat === 'one'}>
                      <Swap.Indicator type="on">
                        <Repeat1Icon />
                      </Swap.Indicator>
                      <Swap.Indicator type="off">
                        <RepeatIcon />
                      </Swap.Indicator>
                    </Swap.Root>
                  </Button.Root>
                {/snippet}
              </Hint>
            </Inline.Root>
          </Stack.Root>
        </Stack.Root>
      </Box.Root>
    </Container.Root>
  </Stack.Root>
</Stack.Root>
