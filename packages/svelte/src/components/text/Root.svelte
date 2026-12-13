<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLElement>,
      VariantProps<typeof styles> {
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
  class={cx(styles({ variant, tone, truncate, numeric }), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
