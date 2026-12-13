---
"@guillaumecatel/svelte": minor
"@guillaumecatel/design-tokens": minor
---

Add `MediaPlayer` (`@guillaumecatel/svelte/components/media-player`), a compound
audio and video player: media, captions drawn from a WebVTT track, a header
(artwork, title, description) and controls (play, skip, mute, captions,
speed, picture in picture, full screen, seek and volume sliders, times). Its
triggers take their icons as snippets, given their state. Variants
`contained`, `overlay` and `minimal`, sizes `sm` to `lg`; a container that
drops secondary controls when narrow. The playback state is bindable, the
labels translatable, and keyboard shortcuts drive it while the focus is in
it.

Its tokens are `media-player.*`, over the new theme colors `color.media.*`
(background, scrim, text and track around a video, whatever the theme).

The title and the description follow the size of the player (`lg`: a heading).
