<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLSpanElement>,
      VariantProps<typeof styles> {
    ref?: HTMLSpanElement | null
  }

  let {
    ref = $bindable(null),
    variant,
    tone,
    size,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<span
  data-component="Badge.Root"
  bind:this={ref}
  class={cx(styles({ variant, tone, size }), className)}
  {...props}
>
  {@render children?.()}
</span>
