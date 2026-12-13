/**
 * Plays the audio of the player on another device (a speaker, a TV): the
 * browser's own picker, through the Remote Playback API, or AirPlay's in
 * Safari. Without either, or with nothing loaded, a toast says why.
 */
import { toaster } from '#/lib/toaster'
import { m } from '#/messages/messages'

/** Safari's AirPlay picker, outside the standards. */
type AirPlayAudio = HTMLAudioElement & {
  webkitShowPlaybackTargetPicker?: () => void
}

const tell = (title: string) => toaster.create({ title, type: 'info' })

export const cast = async () => {
  const audio = document.querySelector<AirPlayAudio>(
    'audio[data-component="MediaPlayer.Audio"]',
  )
  if (!audio?.currentSrc) {
    tell(m['examples.music-streaming-app.header.cast_no_audio']())
    return
  }
  if (audio.webkitShowPlaybackTargetPicker) {
    audio.webkitShowPlaybackTargetPicker()
    return
  }
  if (!('remote' in audio)) {
    tell(m['examples.music-streaming-app.header.cast_unsupported']())
    return
  }
  try {
    await audio.remote.prompt()
  } catch (error) {
    // The picker closed without a device: nothing to say.
    if (error instanceof DOMException && error.name === 'AbortError') return
    tell(
      error instanceof DOMException && error.name === 'NotSupportedError'
        ? m['examples.music-streaming-app.header.cast_unsupported']()
        : m['examples.music-streaming-app.header.cast_no_device'](),
    )
  }
}
