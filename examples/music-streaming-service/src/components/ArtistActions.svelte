<script lang="ts">
  import * as Button from '@guillaumecatel/svelte/components/button'
  import AppLocale from '#/components/AppLocale.svelte'

  import { type ArtistPage, artistItem } from '#/lib/catalog/types'
  import { isSaved, library } from '#/lib/stores/library'
  import { toggleInLibrary } from '#/lib/stores/library-actions'
  import { m } from '#/messages/messages'

  import PlayAllButton from './PlayAllButton.svelte'

  /**
   * Actions of an artist page: play its top tracks (or pause them while
   * they play), and follow it (in the library).
   */
  interface Props {
    artist: Pick<ArtistPage, 'id' | 'name' | 'thumbnail' | 'top'>
    /** Followed, as the server rendered it. */
    following?: boolean
  }

  const { artist, following: followingOnServer = false }: Props = $props()

  /** The store once handed over by the layout, the server's until then. */
  const following = $derived(
    $library
      ? isSaved($library, { type: 'artist', id: artist.id })
      : followingOnServer,
  )
</script>

<AppLocale>
  <PlayAllButton
    tracks={artist.top}
    source={`artist/${artist.id}`}
  />

  <Button.Root
    variant={following ? 'subtle' : 'outline'}
    tone="neutral"
    size="lg"
    aria-pressed={following}
    onclick={() => toggleInLibrary(artistItem(artist))}
  >
    {following
      ? m['examples.music-streaming-app.artist.following']()
      : m['examples.music-streaming-app.artist.follow']()}
  </Button.Root>
</AppLocale>
