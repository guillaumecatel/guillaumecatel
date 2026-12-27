<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis'
  import HeartIcon from '@lucide/svelte/icons/heart'
  import LinkIcon from '@lucide/svelte/icons/link'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import UserRoundIcon from '@lucide/svelte/icons/user-round'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Menu from '@guillaumecatel/svelte/components/menu'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import AppLocale from '#/components/AppLocale.svelte'
  import { playable } from '#/helpers'
  import { type Collection, collectionItem } from '#/lib/catalog/types'
  import { isSaved, library } from '#/lib/stores/library'
  import { copyLink, toggleInLibrary } from '#/lib/stores/library-actions'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { uniqueId } from '#/lib/unique-id'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import Hint from './Hint.svelte'

  /**
   * Actions of an album or a playlist page: play it (from its first track,
   * or pause it while one of its tracks plays), save it in the library,
   * and more.
   */
  interface Props {
    collection: Collection
    /** In the library, as the server rendered it. */
    saved?: boolean
  }

  const { collection, saved: savedOnServer = false }: Props = $props()

  /** Its messages, each named in full so the bundle keeps only these. */
  const MESSAGES = {
    play: m['examples.music-streaming-app.collection.play'],
    pause: m['examples.music-streaming-app.collection.pause'],
    save: m['examples.music-streaming-app.collection.save'],
    unsave: m['examples.music-streaming-app.collection.unsave'],
    more: m['examples.music-streaming-app.collection.more'],
    go_to_artist: m['examples.music-streaming-app.collection.go_to_artist'],
    search_curator: m['examples.music-streaming-app.collection.search_curator'],
    copy_link: m['examples.music-streaming-app.collection.copy_link'],
  }
  const t = (key: keyof typeof MESSAGES) => MESSAGES[key]()

  const source = $derived(`${collection.type}/${collection.id}`)
  /** It plays from this collection, or one of its tracks is loaded. */
  const loaded = $derived(
    $player.source === source ||
      collection.tracks.some((track) => track.id === $player.current?.id),
  )
  const playing = $derived(loaded && $player.playing)

  /** The store once handed over by the layout, the server's until then. */
  const saved = $derived(
    $library ? isSaved($library, collection) : savedOnServer,
  )

  const moreId = uniqueId('collection-more')

  const togglePlay = () => {
    const [first, ...rest] = collection.tracks.map(playable)
    if (loaded) togglePlaying()
    else if (first) play(first, rest, source)
  }

  const act = (action: string) => {
    if (action === 'artist') {
      // An album: its artist's page; a playlist: a search for its curator.
      void navigate(
        localizeHref(
          collection.artistId
            ? `/artist/${collection.artistId}`
            : `/search?q=${encodeURIComponent(collection.artist)}`,
        ),
      )
    } else if (action === 'copy') {
      void copyLink()
    }
  }
</script>

<AppLocale>
  <Button.Root
    size="lg"
    onclick={togglePlay}
  >
    <Swap.Root swap={playing}>
      <Swap.Indicator type="on">
        <PauseIcon fill="currentColor" />
      </Swap.Indicator>
      <Swap.Indicator type="off">
        <PlayIcon fill="currentColor" />
      </Swap.Indicator>
    </Swap.Root>
    {playing ? t('pause') : t('play')}
  </Button.Root>

  <Hint label={saved ? t('unsave') : t('save')}>
    {#snippet children(props)}
      <Button.Root
        {...props({
          'aria-label': t('save'),
          'aria-pressed': saved,
          onclick: () => toggleInLibrary(collectionItem(collection)),
        })}
        variant={saved ? 'subtle' : 'ghost'}
        tone="neutral"
        size="lg"
        iconOnly
      >
        <HeartIcon fill={saved ? 'currentColor' : 'none'} />
      </Button.Root>
    {/snippet}
  </Hint>

  <Menu.Root
    ids={{ trigger: moreId }}
    onSelect={(details) => act(details.value)}
  >
    <Hint
      label={t('more')}
      id={moreId}
    >
      {#snippet children(hint)}
        <Menu.Trigger>
          {#snippet asChild(props)}
            <Button.Root
              {...props(hint({ 'aria-label': t('more') }))}
              variant="ghost"
              tone="neutral"
              size="lg"
              iconOnly
            >
              <EllipsisIcon />
            </Button.Root>
          {/snippet}
        </Menu.Trigger>
      {/snippet}
    </Hint>
    <Portal.Root>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.Item value="artist">
            <UserRoundIcon />
            {collection.type === 'album'
              ? t('go_to_artist')
              : t('search_curator')}
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item value="copy">
            <LinkIcon />
            {t('copy_link')}
          </Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Portal.Root>
  </Menu.Root>
</AppLocale>
