<script lang="ts">
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import AppLocale from '#/components/AppLocale.svelte'

  import type { CollectionTrack } from '#/lib/catalog/types'
  import { initLiked, liked as likedStore } from '#/lib/stores/liked'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import PlayAllButton from './PlayAllButton.svelte'
  import TrackList from './TrackList.svelte'

  /**
   * The liked tracks: play them all, or one by one. It follows the store,
   * so a track unliked here leaves the list at once.
   */
  interface Props {
    /** The tracks the server loaded, the most recent first. */
    tracks: CollectionTrack[]
    /** Their ids, as the cookie holds them. */
    liked: readonly string[]
  }

  const { tracks, liked }: Props = $props()

  $effect(() => initLiked(liked))

  const ids = $derived($likedStore ?? liked)
  const shown = $derived(tracks.filter((track) => ids.includes(track.id)))

  const SOURCE = 'liked'
</script>

<AppLocale>
  {#if shown.length === 0}
    <Box.Root paddingY="2xl">
      <Stack.Root
        gap="md"
        align="start"
      >
        <Heading.Root
          level={2}
          size="md"
        >
          {m['examples.music-streaming-app.liked.empty']()}
        </Heading.Root>
        <Text.Root tone="muted"
          >{m['examples.music-streaming-app.liked.empty_hint']()}</Text.Root
        >
        <Button.Root href={localizeHref('/')}>
          {m['examples.music-streaming-app.library.explore']()}
        </Button.Root>
      </Stack.Root>
    </Box.Root>
  {:else}
    <Stack.Root gap="xl">
      <Stack.Root
        gap="md"
        align="start"
      >
        <Text.Root tone="muted">
          {m['examples.music-streaming-app.library.playlist']({
            count: shown.length,
          })}
        </Text.Root>
        <PlayAllButton
          tracks={shown}
          source={SOURCE}
        />
      </Stack.Root>
      <TrackList
        tracks={shown}
        source={SOURCE}
        showAlbum
        {liked}
      />
    </Stack.Root>
  {/if}
</AppLocale>
