<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'

  import { inputGroup } from '@guillaumecatel/recipes/components/input'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /**
   * The input of a `Group`, bare: the group draws the box and the focus
   * ring. Needs no context, so it composes in Astro pages too.
   */
  interface Props extends Omit<HTMLInputAttributes, 'size'> {
    ref?: HTMLInputElement | null
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    ...props
  }: Props = $props()
</script>

<input
  data-component="Input.Control"
  bind:this={ref}
  bind:value
  class={cx(inputGroup().input(), className)}
  {...props}
>
