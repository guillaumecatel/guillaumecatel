<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { stat } from '@guillaumecatel/recipes/components/stat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    ref?: HTMLSpanElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<span
  data-component="Stat.Unit"
  bind:this={ref}
  class={cx(stat().unit(), className)}
  {...props}
>
  {@render children?.()}
</span>
