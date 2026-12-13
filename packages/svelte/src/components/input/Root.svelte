<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import type { InputVariants } from '../../recipes'
  import { styles } from './styles'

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
  class={cx(styles({ size, variant }), className)}
  {...props}
>
