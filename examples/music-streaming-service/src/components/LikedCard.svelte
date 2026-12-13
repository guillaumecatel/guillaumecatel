<script lang="ts">
  import * as Image from '@guillaumecatel/svelte/components/image'
  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as MediaCard from '@guillaumecatel/svelte/components/media-card'

  import { liked as likedStore } from '#/lib/stores/liked'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  /**
   * The liked tracks, as a card of the library page: their page and how
   * many they are. No play button: their page has one.
   */
  interface Props {
    /** Their ids, as the server rendered them (their cookie). */
    initial: readonly string[]
  }

  const { initial }: Props = $props()

  const count = $derived(($likedStore ?? initial).length)
</script>

<MediaCard.Root interactive>
  <MediaCard.Media>
    <Image.Root
      src="/images/liked.svg"
      alt=""
      ratio="square"
      shape="rounded"
      loading="eager"
      bordered
    />
  </MediaCard.Media>
  <MediaCard.Content>
    <MediaCard.Title>
      <Link.Root
        href={localizeHref('/library/liked')}
        underline="hover"
        overlay
      >
        {m['examples.music-streaming-app.liked.title']()}
      </Link.Root>
    </MediaCard.Title>
    <MediaCard.Description>
      {m['examples.music-streaming-app.library.playlist']({ count })}
    </MediaCard.Description>
  </MediaCard.Content>
</MediaCard.Root>
