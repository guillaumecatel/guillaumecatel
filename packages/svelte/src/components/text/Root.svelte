<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { text } from '@guillaumecatel/recipes/components/text'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      VariantProps<typeof text> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'p' | 'span' | 'div' | 'label' | 'strong' | 'em' | 'small' | 'code'
  }

  let {
    ref = $bindable(null),
    as = 'p',
    variant,
    tone,
    truncate,
    numeric,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  data-component="Text.Root"
  this={as}
  bind:this={ref}
  class={cx(text({ variant, tone, truncate, numeric }), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
