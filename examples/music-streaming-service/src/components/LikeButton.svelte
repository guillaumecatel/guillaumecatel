<script lang="ts">
  import HeartIcon from '@lucide/svelte/icons/heart'

  import * as Button from '@guillaumecatel/svelte/components/button'

  import { liked, toggleLike } from '#/lib/stores/liked'
  import { m } from '#/messages/messages'

  import Hint from './Hint.svelte'

  /**
   * Likes a track, or unlikes it: a heart, filled once liked. A toggle
   * (`aria-pressed`), so its name stays the same.
   */
  interface Props {
    track: { id: string; title: string }
    /** The liked tracks, as the server rendered them. */
    initial?: readonly string[]
    size?: 'sm' | 'md'
  }

  const { track, initial = [], size = 'sm' }: Props = $props()

  const pressed = $derived(($liked ?? initial).includes(track.id))
</script>

<Hint
  label={pressed
    ? m['examples.music-streaming-app.liked.remove']()
    : m['examples.music-streaming-app.liked.add']()}
>
  {#snippet children(props)}
    <Button.Root
      {...props({
        'aria-label': m['examples.music-streaming-app.liked.like']({
          title: track.title,
        }),
        'aria-pressed': pressed,
        onclick: () => toggleLike(track.id),
      })}
      variant="ghost"
      tone="neutral"
      {size}
      iconOnly
    >
      <HeartIcon fill={pressed ? 'currentColor' : 'none'} />
    </Button.Root>
  {/snippet}
</Hint>
