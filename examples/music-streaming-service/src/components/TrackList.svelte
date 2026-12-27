<script lang="ts">
  import AudioLinesIcon from '@lucide/svelte/icons/audio-lines'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import * as Item from '@guillaumecatel/svelte/components/item'
  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as MediaPlayer from '@guillaumecatel/svelte/components/media-player'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import * as Table from '@guillaumecatel/svelte/components/table'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as VisuallyHidden from '@guillaumecatel/svelte/utilities/visually-hidden'

  import AppLocale from '#/components/AppLocale.svelte'
  import { playable } from '#/helpers'
  import type { CollectionTrack } from '#/lib/catalog/types'
  import { initLiked } from '#/lib/stores/liked'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import LikeButton from './LikeButton.svelte'
  import Picture from './Picture.svelte'

  /**
   * Tracks, one row each (an album, a playlist, the top tracks of an
   * artist, search results): the cover of the track, its title and artist
   * (a link to its page), its album (`showAlbum`) and its length.
   *
   * A play button lies over the cover, shown while the row is hovered or
   * focused. The track playing shows audio lines there instead, swapped
   * for pause while hovered. A click anywhere on a row plays its track (or
   * pauses it), unless it ended a text selection.
   */
  interface Props {
    tracks: CollectionTrack[]
    /** What they belong to (`{type}/{id}`), for the player. */
    source?: string | null
    /** Shows the album of each track (a link to its page), from `md` up. */
    showAlbum?: boolean
    /** The liked tracks, as the server rendered them (their cookie). */
    liked?: readonly string[]
  }

  const {
    tracks,
    source = null,
    showAlbum = false,
    liked = [],
  }: Props = $props()

  $effect(() => initLiked(liked))

  /** The row under the pointer or holding the focus. */
  let hovered = $state<string | null>(null)

  const isCurrent = (track: CollectionTrack) => $player.current?.id === track.id
  const isPlaying = (track: CollectionTrack) =>
    isCurrent(track) && $player.playing

  /** Plays the track, then the rest of the list. */
  const toggle = (track: CollectionTrack) => {
    if (isCurrent(track)) return togglePlaying()
    const index = tracks.indexOf(track)
    play(playable(track), tracks.slice(index + 1).map(playable), source)
  }

  const playRow = (event: MouseEvent, track: CollectionTrack) => {
    const target = event.target
    if (target instanceof Element && target.closest('button, a')) return
    if (getSelection()?.isCollapsed === false) return
    toggle(track)
  }

  const label = (track: CollectionTrack) =>
    isPlaying(track)
      ? m['examples.music-streaming-app.home.pause']({ title: track.title })
      : m['examples.music-streaming-app.home.play']({ title: track.title })
</script>

<AppLocale>
  <Table.Root spaced>
    <Table.Caption captionHidden
      >{m['examples.music-streaming-app.collection.tracklist']()}</Table.Caption
    >
    <Table.Header>
      <Table.Row>
        <Table.HeaderCell truncate
          >{m[
            'examples.music-streaming-app.collection.title'
          ]()}</Table.HeaderCell
        >
        {#if showAlbum}
          <Table.HeaderCell
            hideBelow="md"
            truncate
            >{m[
              'examples.music-streaming-app.collection.album'
            ]()}</Table.HeaderCell
          >
        {/if}
        <Table.HeaderCell fit>
          <VisuallyHidden.Root>
            {m['examples.music-streaming-app.liked.title']()}
          </VisuallyHidden.Root>
        </Table.HeaderCell>
        <Table.HeaderCell
          align="end"
          fit
        >
          {m['examples.music-streaming-app.collection.duration']()}
        </Table.HeaderCell>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each tracks as track (track.id)}
        {@const playing = isPlaying(track)}
        {@const active = hovered === track.id}
        <Table.Row
          interactive
          current={isCurrent(track)}
          onclick={(event) => playRow(event, track)}
          onpointerenter={() => (hovered = track.id)}
          onpointerleave={() => (hovered = null)}
          onfocusin={() => (hovered = track.id)}
          onfocusout={() => (hovered = null)}
        >
          <Table.Cell truncate>
            <Item.Root>
              <Item.Media>
                <Picture
                  src={track.cover}
                  alt=""
                  size="sm"
                  shape="rounded"
                />
                <Item.MediaOverlay
                  as="button"
                  shape="rounded"
                  visible={active || playing}
                  aria-label={label(track)}
                  onclick={() => toggle(track)}
                >
                  <!-- Play; once it plays, audio lines (pause under the pointer). -->
                  <Swap.Root swap={playing}>
                    <Swap.Indicator type="on">
                      <Swap.Root swap={active}>
                        <Swap.Indicator type="on">
                          <PauseIcon fill="currentColor" />
                        </Swap.Indicator>
                        <Swap.Indicator type="off">
                          <AudioLinesIcon />
                        </Swap.Indicator>
                      </Swap.Root>
                    </Swap.Indicator>
                    <Swap.Indicator type="off">
                      <PlayIcon fill="currentColor" />
                    </Swap.Indicator>
                  </Swap.Root>
                </Item.MediaOverlay>
              </Item.Media>
              <Item.Content>
                <Item.Title dir="auto">{track.title}</Item.Title>
                <Item.Description dir="auto">
                  <Link.Root
                    href={localizeHref(`/artist/${track.artistId}`)}
                    tone="muted"
                    underline="hover"
                  >
                    {track.artist}
                  </Link.Root>
                </Item.Description>
              </Item.Content>
            </Item.Root>
          </Table.Cell>
          {#if showAlbum}
            <Table.Cell
              hideBelow="md"
              truncate
            >
              <Text.Root
                variant="body-sm"
                tone="muted"
                truncate
                dir="auto"
              >
                <Link.Root
                  href={localizeHref(`/album/${track.albumId}`)}
                  tone="muted"
                  underline="hover"
                >
                  {track.album}
                </Link.Root>
              </Text.Root>
            </Table.Cell>
          {/if}
          <Table.Cell fit>
            <LikeButton
              {track}
              initial={liked}
            />
          </Table.Cell>
          <Table.Cell
            align="end"
            numeric
          >
            {MediaPlayer.formatTime(track.duration)}
          </Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
</AppLocale>
