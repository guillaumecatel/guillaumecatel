<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { stat } from '@guillaumecatel/recipes/components/stat'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<div
  data-component="Stat.Root"
  bind:this={ref}
  class={cx(stat().root(), className)}
  {...props}
>
  {@render children?.()}
</div>
