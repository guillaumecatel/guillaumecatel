<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useMediaPlayer } from './context'
  import { styles } from './styles'

  /**
   * The captions of the video, drawn by the player (over the controls of
   * the `overlay` variant) rather than by the browser. Shows the cues of the
   * first `<track kind="captions">` (or `subtitles`) while `captions` is on.
   */
  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
  }

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const player = useMediaPlayer()
  const slots = $derived(styles({ variant: player.variant, size: player.size }))
</script>

{#if player.captions && player.cues.length > 0}
  <div
    data-component="MediaPlayer.Captions"
    bind:this={ref}
    class={cx(slots.captions(), className)}
    {...props}
  >
    {#each player.cues as line, index (index)}
      <span
        data-part="cue"
        class={slots.cue()}
        >{line}</span
      >
    {/each}
  </div>
{/if}
