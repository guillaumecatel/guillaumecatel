<script lang="ts">
  import ListMusicIcon from '@lucide/svelte/icons/list-music'
  import Maximize2Icon from '@lucide/svelte/icons/maximize-2'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import SkipBackIcon from '@lucide/svelte/icons/skip-back'
  import SkipForwardIcon from '@lucide/svelte/icons/skip-forward'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'
  import { untrack } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Drawer from '@guillaumecatel/svelte/components/drawer'
  import * as MediaPlayer from '@guillaumecatel/svelte/components/media-player'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'
  import * as Show from '@guillaumecatel/svelte/layout/show'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import AppLocale from '#/components/AppLocale.svelte'
  import Hint from '#/components/Hint.svelte'
  import LikeButton from '#/components/LikeButton.svelte'
  import Player from '#/components/Player.svelte'
  import PlayerQueue from '#/components/PlayerQueue.svelte'
  import PlayerView from '#/components/PlayerView.svelte'
  import { playable } from '#/helpers'
  import type { TrackPage } from '#/lib/catalog/types'
  import { imageSources } from '#/lib/images'
  import { enterBar } from '#/lib/player/arrival'
  import { listenMediaSession } from '#/lib/player/media-session'
  import { prepareOpening } from '#/lib/player/opening'
  import { persistPlayer, restorePlayer } from '#/lib/player/persist'
  import { back } from '#/lib/player/position.svelte'
  import { listenRadio } from '#/lib/player/radio'
  import {
    closePlayer,
    listenTrackRoute,
    openPlayer,
  } from '#/lib/player/track-route'
  import { initLiked } from '#/lib/stores/liked'
  import { load, next, player, type Track } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  /**
   * The player, in the footer of the layout, once a play button was pressed:
   * a bar, which opens in full (`PlayerView`) in a drawer over the whole
   * viewport. A click
   * on the bar opens it, unless it hit one of its controls. The layout keeps
   * it from page to page (`transition:persist`), the audio with it.
   *
   * Opened, it is the page of its track (`/track/:id`): opened from the bar,
   * the browser replaces the URL; loaded at that address, the server renders
   * the same view, opened (`initial`).
   */

  interface Props {
    /** The page of a track, loaded into the player when nothing plays. */
    initial?: TrackPage
    /** The liked tracks, as the server rendered them (their cookie). */
    liked?: readonly string[]
  }

  const { initial, liked = [] }: Props = $props()

  $effect(() => initLiked(liked))

  // The server renders the track of the page; the browser loads it into the
  // store (shared by every request on the server), unless something plays.
  const track = $derived(
    $player.current ?? (initial ? playable(initial.track) : null),
  )
  $effect(() => {
    // Nothing loaded: the page of a track, or what played before a reload.
    if (!initial) restorePlayer()
    else if (!player.get().current) {
      load(
        playable(initial.track),
        initial.upNext.map(playable),
        initial.source,
      )
    }
  })
  $effect(() => listenTrackRoute())
  // The view the server rendered, until it closes.
  let served = $state(untrack(() => initial !== undefined))
  $effect(() => {
    if ($player.current && !$player.expanded) served = false
  })
  $effect(() => {
    if ($player.current) prepareOpening().catch(() => {})
  })
  $effect(() => persistPlayer())
  $effect(() => listenMediaSession())
  $effect(() => listenRadio())

  /** Its messages, each named in full so the bundle keeps only these. */
  const MESSAGES = {
    open: m['examples.music-streaming-app.player.open'],
    now_playing: m['examples.music-streaming-app.player.now_playing'],
    queue: m['examples.music-streaming-app.player.queue'],
  }
  const t = (key: keyof typeof MESSAGES) => MESSAGES[key]()

  let bar = $state<HTMLElement | null>(null)
  // It slides in with the first track, unless the player opens over it.
  $effect(() => {
    const element = bar
    return untrack(() =>
      element && !served && !$player.expanded ? enterBar(element) : undefined,
    )
  })
  let queueOpen = $state(false)
  let closeButton = $state<HTMLButtonElement | null>(null)

  /** The open button of the layout shown (the bar has two), to focus back. */
  const openButton = () =>
    [...(bar?.querySelectorAll<HTMLElement>('[data-player-open]') ?? [])].find(
      (button) => button.checkVisibility(),
    ) ?? null

  /** Unless the click hit a control or ended a text selection. */
  const openFromBar = (event: MouseEvent) => {
    const target = event.target
    if (!(target instanceof Element)) return
    // The sliders of the player and the Ark parts are controls too.
    if (
      target.closest('a, button, input, label, [role="slider"], [data-scope]')
    )
      return
    if (getSelection()?.isCollapsed === false) return
    openPlayer()
  }
</script>

{#snippet playIcon({ paused }: { paused: boolean })}
  <Swap.Root swap={paused}>
    <Swap.Indicator type="on">
      <PlayIcon fill="currentColor" />
    </Swap.Indicator>
    <Swap.Indicator type="off">
      <PauseIcon fill="currentColor" />
    </Swap.Indicator>
  </Swap.Root>
{/snippet}

{#snippet muteIcon({ muted }: { muted: boolean })}
  <Swap.Root swap={muted}>
    <Swap.Indicator type="on">
      <VolumeXIcon />
    </Swap.Indicator>
    <Swap.Indicator type="off">
      <Volume2Icon />
    </Swap.Indicator>
  </Swap.Root>
{/snippet}

{#snippet header(track: Track)}
  <MediaPlayer.Header>
    <!-- The `media-player.artwork-size-sm` token: 2rem. -->
    <MediaPlayer.Artwork {...imageSources(track.cover, { width: 32 })} />
    <MediaPlayer.Info>
      <MediaPlayer.Title dir="auto">{track.title}</MediaPlayer.Title>
      <MediaPlayer.Description dir="auto">
        {track.description}
      </MediaPlayer.Description>
    </MediaPlayer.Info>
  </MediaPlayer.Header>
{/snippet}

{#snippet progress()}
  <MediaPlayer.Controls>
    <MediaPlayer.Time />
    <MediaPlayer.Seek />
    <MediaPlayer.Time type="remaining" />
  </MediaPlayer.Controls>
{/snippet}

{#snippet queueTrigger()}
  <Hint
    label={t('queue')}
    placement="top"
  >
    {#snippet children(props)}
      <Button.Root
        {...props({
          'aria-label': t('queue'),
          'aria-haspopup': 'dialog',
          'aria-expanded': queueOpen,
          onclick: () => {
            queueOpen = true
          },
        })}
        variant="ghost"
        tone="neutral"
        size="sm"
        iconOnly
      >
        <ListMusicIcon />
      </Button.Root>
    {/snippet}
  </Hint>
{/snippet}

{#snippet openTrigger()}
  <Hint
    label={t('open')}
    placement="top"
  >
    {#snippet children(props)}
      <Button.Root
        {...props({ 'aria-label': t('open'), onclick: openPlayer })}
        data-player-open
        variant="ghost"
        tone="neutral"
        size="sm"
        iconOnly
      >
        <Maximize2Icon />
      </Button.Root>
    {/snippet}
  </Hint>
{/snippet}

<AppLocale>
  {#if track}
    <Player {track}>
      <Drawer.Root
        size="full"
        open={$player.expanded || (!$player.current && initial !== undefined)}
        onOpenChange={(details) =>
          details.open ? openPlayer() : closePlayer()}
        lazyMount
        unmountOnExit
        initialFocusEl={() => closeButton}
        finalFocusEl={openButton}
      >
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions: the open button opens it from the keyboard. -->
        <Box.Root
          bind:ref={bar}
          border="top"
          paddingX="lg"
          paddingY="sm"
          style="cursor: pointer"
          onclick={openFromBar}
        >
          <!-- Wide: the track, the controls over the progress, the volume. -->
          <Show.Root above="md">
            <Grid.Root
              columns={3}
              gap="lg"
            >
              {@render header(track)}
              <Stack.Root gap="none">
                <Inline.Root
                  dir="ltr"
                  justify="center"
                  gap="2xs"
                  wrap={false}
                >
                  <Hint
                    label={m['examples.music-streaming-app.player.previous']()}
                    placement="top"
                  >
                    {#snippet children(props)}
                      <Button.Root
                        {...props({
                          'aria-label':
                            m['examples.music-streaming-app.player.previous'](),
                          onclick: back,
                        })}
                        variant="ghost"
                        tone="neutral"
                        size="sm"
                        iconOnly
                      >
                        <SkipBackIcon fill="currentColor" />
                      </Button.Root>
                    {/snippet}
                  </Hint>
                  <MediaPlayer.PlayTrigger children={playIcon} />
                  <Hint
                    label={m['examples.music-streaming-app.player.next']()}
                    placement="top"
                  >
                    {#snippet children(props)}
                      <Button.Root
                        {...props({
                          'aria-label':
                            m['examples.music-streaming-app.player.next'](),
                          onclick: next,
                        })}
                        variant="ghost"
                        tone="neutral"
                        size="sm"
                        iconOnly
                        disabled={$player.queue.length === 0 &&
                          $player.repeat !== 'all'}
                      >
                        <SkipForwardIcon fill="currentColor" />
                      </Button.Root>
                    {/snippet}
                  </Hint>
                </Inline.Root>
                {@render progress()}
              </Stack.Root>
              <Inline.Root
                gap="xs"
                justify="end"
                wrap={false}
              >
                <LikeButton
                  {track}
                  initial={liked}
                />
                <MediaPlayer.Controls>
                  <Hint
                    label={m[
                      'examples.music-streaming-app.player.controls.mute'
                    ]()}
                    placement="top"
                  >
                    {#snippet children(props)}
                      <MediaPlayer.MuteTrigger
                        {...props()}
                        children={muteIcon}
                      />
                    {/snippet}
                  </Hint>
                  <MediaPlayer.Volume />
                </MediaPlayer.Controls>
                {@render queueTrigger()}
                {@render openTrigger()}
              </Inline.Root>
            </Grid.Root>
          </Show.Root>

          <!-- Narrow: the track and play over the progress; the volume is the device's. -->
          <Show.Root below="md">
            <Stack.Root gap="none">
              <Inline.Root
                justify="between"
                gap="md"
                wrap={false}
              >
                {@render header(track)}
                <Inline.Root
                  gap="xs"
                  wrap={false}
                >
                  <LikeButton
                    {track}
                    initial={liked}
                  />
                  <MediaPlayer.PlayTrigger children={playIcon} />
                  {@render queueTrigger()}
                  {@render openTrigger()}
                </Inline.Root>
              </Inline.Root>
              {@render progress()}
            </Stack.Root>
          </Show.Root>
        </Box.Root>

        <PlayerQueue bind:open={queueOpen} />

        <!-- Opened: the page of the track, over the whole viewport, sliding up. -->
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content aria-label={t('now_playing')}>
            <PlayerView
              {track}
              {served}
              {liked}
              bind:closeButton
              onclose={closePlayer}
            />
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </Player>
  {/if}
</AppLocale>
