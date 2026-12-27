<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import {
    mediaPlayer,
    type Size,
    type Variant,
  } from '@guillaumecatel/recipes/components/media-player'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setMediaPlayerContext } from './context'
  import {
    defaultTranslations,
    MediaPlayerState,
    type MediaPlayerTranslations,
  } from './state.svelte'

  /**
   * An audio or video player, named by its `Title`. Holds the media
   * (`Viewport` > `Video`, or `Audio`) and the controls; with `shortcuts`,
   * the keyboard drives it while the focus is in it.
   */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /**
     * `contained`: a card, the controls under the media. `overlay`: the
     * controls over the video, hidden while it plays and the pointer rests.
     * `minimal`: no surface, one row of controls.
     */
    variant?: Variant
    /** Size of the controls and of the artwork. */
    size?: Size
    /** Paused (bindable). */
    paused?: boolean
    /** Playback position in seconds (bindable). */
    currentTime?: number
    /** Volume, from 0 to 1 (bindable). */
    volume?: number
    /** Muted (bindable). */
    muted?: boolean
    /** Speed, 1 being normal (bindable). */
    playbackRate?: number
    /** Captions shown, when the media has a track (bindable). */
    captions?: boolean
    /** Labels of the controls; English by default. */
    translations?: Partial<MediaPlayerTranslations>
    /**
     * Keyboard shortcuts while the focus is in the player: Space or K plays
     * and pauses, ←/→ seek by `seekStep` (J/L by twice as much), ↑/↓ change
     * the volume, M mutes, C toggles the captions, F the full screen, Home,
     * End and 0–9 jump in the media.
     */
    shortcuts?: boolean
    /** Seconds the arrow keys seek by. */
    seekStep?: number
    /** Milliseconds of rest before the `overlay` controls hide. */
    idleDelay?: number
  }

  let {
    ref = $bindable(null),
    variant = 'contained',
    size = 'md',
    paused = $bindable(true),
    currentTime = $bindable(0),
    volume = $bindable(1),
    muted = $bindable(false),
    playbackRate = $bindable(1),
    captions = $bindable(false),
    translations,
    shortcuts = true,
    seekStep = 5,
    idleDelay = 2500,
    children,
    class: className,
    onkeydown,
    onpointermove,
    onpointerleave,
    ...props
  }: Props = $props()

  const uid = $props.id()
  const titleId = `${uid}-title`
  const t = $derived({ ...defaultTranslations, ...translations })

  const player = new MediaPlayerState({
    bindings: {
      get paused() {
        return paused
      },
      set paused(value) {
        paused = value
      },
      get currentTime() {
        return currentTime
      },
      set currentTime(value) {
        currentTime = value
      },
      get volume() {
        return volume
      },
      set volume(value) {
        volume = value
      },
      get muted() {
        return muted
      },
      set muted(value) {
        muted = value
      },
      get playbackRate() {
        return playbackRate
      },
      set playbackRate(value) {
        playbackRate = value
      },
      get captions() {
        return captions
      },
      set captions(value) {
        captions = value
      },
    },
    get variant() {
      return variant
    },
    get size() {
      return size
    },
    get translations() {
      return t
    },
    titleId,
  })
  setMediaPlayerContext(player)

  $effect(() => {
    player.root = ref
  })

  // Full screen and picture in picture, changed by the player or the browser.
  $effect(() => {
    const onFullscreen = () => {
      player.fullscreen = ref != null && document.fullscreenElement === ref
    }
    document.addEventListener('fullscreenchange', onFullscreen)
    return () => document.removeEventListener('fullscreenchange', onFullscreen)
  })

  // The captions of the track, while they are on.
  $effect(() => {
    const track = player.track
    if (track) return player.syncCues(track, captions)
  })

  // Rest: the overlay controls hide while it plays and nothing moves, but
  // never under a keyboard focus.
  let idleTimer: ReturnType<typeof setTimeout> | undefined
  const wake = () => {
    player.idle = false
    clearTimeout(idleTimer)
    if (paused) return
    idleTimer = setTimeout(rest, idleDelay)
  }
  const rest = () => {
    if (paused || player.scrubbing) return
    if (ref?.querySelector(':focus-visible')) return
    player.idle = true
  }
  $effect(() => {
    if (paused) player.idle = false
    else wake()
    return () => clearTimeout(idleTimer)
  })

  /** The element takes the key for itself. */
  const ownsKey = (target: Element, key: string) => {
    if (target.closest('input, textarea, select, [contenteditable="true"]')) {
      return true
    }
    const isButton = target.closest('button, a[href], [role="button"]')
    if (isButton && (key === ' ' || key === 'Enter')) return true
    const isSlider = target.closest('[role="slider"]')
    return (
      isSlider != null &&
      [
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Home',
        'End',
      ].includes(key)
    )
  }

  const handleShortcut = (event: KeyboardEvent): boolean => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
    switch (key) {
      case ' ':
      case 'k':
        player.toggle()
        return true
      case 'j':
        player.seekBy(-2 * seekStep)
        return true
      case 'l':
        player.seekBy(2 * seekStep)
        return true
      case 'ArrowLeft':
        player.seekBy(-seekStep)
        return true
      case 'ArrowRight':
        player.seekBy(seekStep)
        return true
      case 'ArrowUp':
        player.setVolume(volume + 0.05)
        return true
      case 'ArrowDown':
        player.setVolume(volume - 0.05)
        return true
      case 'm':
        player.toggleMute()
        return true
      case 'c':
        player.toggleCaptions()
        return true
      case 'f':
        if (!player.fullscreenSupported) return false
        player.toggleFullscreen()
        return true
      case 'Home':
        player.seekTo(0)
        return true
      case 'End':
        player.seekTo(player.duration)
        return true
      default:
        if (/^[0-9]$/.test(key) && player.seekable) {
          player.seekTo((Number(key) / 10) * player.duration)
          return true
        }
        return false
    }
  }

  const handleKeydown = (
    event: KeyboardEvent & { currentTarget: HTMLElement },
  ) => {
    onkeydown?.(event)
    wake()
    if (!shortcuts || event.defaultPrevented) return
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (!(event.target instanceof Element)) return
    if (ownsKey(event.target, event.key)) return
    if (handleShortcut(event)) event.preventDefault()
  }

  const slots = $derived(mediaPlayer({ variant, size }))
</script>

<section
  data-component="MediaPlayer.Root"
  bind:this={ref}
  aria-labelledby={props['aria-label'] ? undefined : titleId}
  data-state={paused ? 'paused' : 'playing'}
  data-kind={player.kind}
  data-variant={variant}
  data-idle={player.idle ? '' : undefined}
  data-waiting={player.waiting ? '' : undefined}
  data-fullscreen={player.fullscreen ? '' : undefined}
  class={cx(slots.root(), className)}
  onkeydown={handleKeydown}
  onpointermove={(event) => {
    onpointermove?.(event)
    wake()
  }}
  onpointerleave={(event) => {
    onpointerleave?.(event)
    rest()
  }}
  {...props}
>
  {@render children?.()}
</section>
