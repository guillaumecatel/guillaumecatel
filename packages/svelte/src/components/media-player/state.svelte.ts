import type {
  Size,
  Variant,
} from '@guillaumecatel/recipes/components/media-player'

/** Labels of the controls, for assistive technologies. */
export interface MediaPlayerTranslations {
  play: string
  pause: string
  /** Label of a `SeekTrigger` going back `seconds`. */
  seekBackward: (seconds: number) => string
  /** Label of a `SeekTrigger` going forward `seconds`. */
  seekForward: (seconds: number) => string
  /** Label of the seek bar. */
  seek: string
  /** Value of the seek bar: "1:02 of 4:12". */
  timeText: (current: string, duration: string) => string
  volume: string
  mute: string
  captions: string
  /** Label of the `RateTrigger`, followed by the rate ("Playback speed 1.5×"). */
  playbackRate: string
  enterFullscreen: string
  exitFullscreen: string
  enterPip: string
  exitPip: string
}

export const defaultTranslations: MediaPlayerTranslations = {
  play: 'Play',
  pause: 'Pause',
  seekBackward: (seconds) => `Back ${seconds} seconds`,
  seekForward: (seconds) => `Forward ${seconds} seconds`,
  seek: 'Seek',
  timeText: (current, duration) => `${current} of ${duration}`,
  volume: 'Volume',
  mute: 'Mute',
  captions: 'Captions',
  playbackRate: 'Playback speed',
  enterFullscreen: 'Full screen',
  exitFullscreen: 'Exit full screen',
  enterPip: 'Picture in picture',
  exitPip: 'Exit picture in picture',
}

/** The bindable state of the `Root`, read and written through accessors. */
export interface MediaPlayerBindings {
  paused: boolean
  currentTime: number
  volume: number
  muted: boolean
  playbackRate: number
  captions: boolean
}

/** What the `Root` gives the state besides its bindings. */
export interface MediaPlayerOptions {
  readonly bindings: MediaPlayerBindings
  readonly variant: Variant
  readonly size: Size
  readonly translations: MediaPlayerTranslations
  readonly titleId: string
}

/** A time as `m:ss`, or `h:mm:ss` from an hour. */
export const formatTime = (seconds: number): string => {
  const total = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = String(total % 60).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

/** The text of a cue, without its tags (`<v Speaker>`, `<i>`), line by line. */
const cueLines = (cue: TextTrackCue): string[] => {
  if (!('text' in cue) || typeof cue.text !== 'string') return []
  const text =
    typeof VTTCue !== 'undefined' && cue instanceof VTTCue
      ? (cue.getCueAsHTML().textContent ?? '')
      : cue.text
  return text.split('\n').filter((line) => line.trim() !== '')
}

interface WebkitVideo extends HTMLVideoElement {
  webkitEnterFullscreen?: () => void
  webkitDisplayingFullscreen?: boolean
}

/**
 * State and actions of a media player, shared by its parts. The media element
 * owns the playback: the state mirrors it, its actions drive it.
 */
export class MediaPlayerState {
  #options: MediaPlayerOptions

  /** The `Root` element, put in full screen. */
  root = $state<HTMLElement | null>(null)
  /** The `Video` or `Audio` element. */
  media = $state<HTMLMediaElement | null>(null)
  kind = $state<'video' | 'audio' | null>(null)

  duration = $state(Number.NaN)
  buffered = $state<{ start: number; end: number }[]>([])
  seeking = $state(false)
  ended = $state(false)
  /** Waiting for data while playing. */
  waiting = $state(false)
  /** The seek bar is dragged. */
  scrubbing = $state(false)
  /** The pointer has stood still a moment while it plays. */
  idle = $state(false)

  fullscreen = $state(false)
  fullscreenSupported = $state(false)
  pip = $state(false)
  pipSupported = $state(false)

  /** The track of captions or subtitles shown, if the media has one. */
  track = $state<TextTrack | null>(null)
  /** Lines of the cues shown. */
  cues = $state<string[]>([])

  constructor(options: MediaPlayerOptions) {
    this.#options = options
  }

  get variant() {
    return this.#options.variant
  }
  get size() {
    return this.#options.size
  }
  get t() {
    return this.#options.translations
  }
  get titleId() {
    return this.#options.titleId
  }

  get paused() {
    return this.#options.bindings.paused
  }
  set paused(value) {
    this.#options.bindings.paused = value
  }
  get currentTime() {
    return this.#options.bindings.currentTime
  }
  set currentTime(value) {
    this.#options.bindings.currentTime = value
  }
  get volume() {
    return this.#options.bindings.volume
  }
  set volume(value) {
    this.#options.bindings.volume = value
  }
  get muted() {
    return this.#options.bindings.muted
  }
  set muted(value) {
    this.#options.bindings.muted = value
  }
  get playbackRate() {
    return this.#options.bindings.playbackRate
  }
  set playbackRate(value) {
    this.#options.bindings.playbackRate = value
  }
  get captions() {
    return this.#options.bindings.captions
  }
  set captions(value) {
    this.#options.bindings.captions = value
  }

  /** The duration is known (not a live stream, metadata loaded). */
  get seekable() {
    return Number.isFinite(this.duration) && this.duration > 0
  }

  play = () => {
    // Refused without a user gesture (autoplay policy): stays paused.
    this.media?.play().catch(() => {})
  }

  pause = () => this.media?.pause()

  toggle = () => (this.media?.paused ? this.play() : this.pause())

  seekTo = (time: number) => {
    if (!this.media || !this.seekable) return
    const target = clamp(time, 0, this.duration)
    this.media.currentTime = target
    // Shown at once, before the media seeks: repeated keys add up.
    this.currentTime = target
  }

  seekBy = (seconds: number) => this.seekTo(this.currentTime + seconds)

  setVolume = (volume: number) => {
    this.volume = clamp(volume, 0, 1)
    this.muted = this.volume === 0
  }

  toggleMute = () => {
    // Unmuted at no volume: back to an audible level.
    if (this.muted && this.volume === 0) this.volume = 1
    this.muted = !this.muted
  }

  toggleCaptions = () => {
    if (this.track) this.captions = !this.captions
  }

  toggleFullscreen = () => {
    const video = this.media as WebkitVideo | null
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else if (document.fullscreenEnabled && this.root) {
      this.root.requestFullscreen().catch(() => {})
    } else {
      // iOS: only the video goes full screen, with the system controls.
      video?.webkitEnterFullscreen?.()
    }
  }

  togglePip = () => {
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(() => {})
    } else if (this.media instanceof HTMLVideoElement) {
      this.media.requestPictureInPicture().catch(() => {})
    }
  }

  /** Whether the media can go full screen, then picture in picture. */
  detectSupport = () => {
    const video = this.media as WebkitVideo | null
    const isVideo = this.kind === 'video'
    this.fullscreenSupported =
      isVideo &&
      (document.fullscreenEnabled ||
        typeof video?.webkitEnterFullscreen === 'function')
    this.pipSupported =
      isVideo &&
      'pictureInPictureEnabled' in document &&
      document.pictureInPictureEnabled
  }

  /** The first track of captions or subtitles of the media. */
  findTrack = () => {
    const tracks = this.media ? Array.from(this.media.textTracks) : []
    this.track =
      tracks.find(
        (track) => track.kind === 'captions' || track.kind === 'subtitles',
      ) ?? null
  }

  /**
   * Shows the cues of the track in the `Captions` part (mode `hidden`: the
   * browser loads them without drawing them) while `captions` is on.
   */
  syncCues = (track: TextTrack, shown: boolean) => {
    track.mode = shown ? 'hidden' : 'disabled'
    const update = () => {
      this.cues = Array.from(track.activeCues ?? []).flatMap(cueLines)
    }
    update()
    if (!shown) return
    track.addEventListener('cuechange', update)
    return () => track.removeEventListener('cuechange', update)
  }
}
