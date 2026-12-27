<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { alert } from '@guillaumecatel/recipes/components/alert'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(alert().indicator(), className))
</script>

<span
  data-component="Alert.Indicator"
  bind:this={ref}
  class={classes}
  aria-hidden="true"
  {...props}
>
  {@render children?.()}
</span>
