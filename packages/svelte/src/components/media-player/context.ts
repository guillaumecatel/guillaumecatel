import { createContext } from 'svelte'

import type { MediaPlayerState } from './state.svelte'

const [getMediaPlayerContext, setMediaPlayerContext] =
  createContext<MediaPlayerState>()

export { setMediaPlayerContext }

/** The state of the player: its parts need their `Root`. */
export const useMediaPlayer = (): MediaPlayerState => getMediaPlayerContext()
