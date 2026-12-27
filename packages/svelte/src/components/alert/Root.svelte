<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { alert, type Tone } from '@guillaumecatel/recipes/components/alert'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div' | 'section' | 'aside'
    /** What the message is about: its colors. */
    tone?: Tone
  }

  let {
    ref = $bindable(null),
    as = 'div',
    tone = 'neutral',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(alert({ tone }).root(), className))
</script>

<svelte:element
  data-component="Alert.Root"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
