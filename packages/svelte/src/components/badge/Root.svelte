<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { badge } from '@guillaumecatel/recipes/components/badge'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLSpanElement>,
      VariantProps<typeof badge> {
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
  class={cx(badge({ variant, tone, size }), className)}
  {...props}
>
  {@render children?.()}
</span>
