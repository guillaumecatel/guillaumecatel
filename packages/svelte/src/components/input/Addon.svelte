<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { inputGroup } from '@guillaumecatel/recipes/components/input'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /**
   * An icon (decorative: the input has its own label) or a button, before
   * or after the input of a `Group`.
   */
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
  data-component="Input.Addon"
  bind:this={ref}
  class={cx(inputGroup().addon(), className)}
  {...props}
>
  {@render children?.()}
</span>
