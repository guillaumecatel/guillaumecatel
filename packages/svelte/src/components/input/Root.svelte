<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'

  import { input } from '@guillaumecatel/recipes/components/input'
  import { cx } from '@guillaumecatel/recipes/lib/variants'
  import type { InputVariants } from '@guillaumecatel/recipes/shared'

  interface Props
    extends Omit<HTMLInputAttributes, 'size' | 'height'>,
      Omit<InputVariants, 'height'> {
    ref?: HTMLInputElement | null
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    size,
    variant,
    class: className,
    ...props
  }: Props = $props()
</script>

<input
  data-component="Input.Root"
  bind:this={ref}
  bind:value
  class={cx(input({ size, variant }), className)}
  {...props}
>
