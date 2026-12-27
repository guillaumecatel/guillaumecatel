<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { alert } from '@guillaumecatel/recipes/components/alert'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'p' | 'div'
  }

  let {
    ref = $bindable(null),
    as = 'p',
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(alert().description(), className))
</script>

<svelte:element
  data-component="Alert.Description"
  this={as}
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</svelte:element>
