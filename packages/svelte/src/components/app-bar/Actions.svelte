<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { appBar } from '@guillaumecatel/recipes/components/app-bar'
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
  data-component="AppBar.Actions"
  bind:this={ref}
  class={cx(appBar().actions(), className)}
  {...props}
>
  {@render children?.()}
</div>
