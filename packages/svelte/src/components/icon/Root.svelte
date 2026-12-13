<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLSpanElement>,
      VariantProps<typeof styles> {
    ref?: HTMLSpanElement | null
    /**
     * Accessible name of a meaningful icon. Without it, the icon is decorative
     * and hidden from assistive technologies.
     */
    label?: string
  }

  let {
    ref = $bindable(null),
    size,
    mirror,
    label,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

{#if label}
  <span
    data-component="Icon.Root"
    bind:this={ref}
    role="img"
    aria-label={label}
    class={cx(styles({ size, mirror }), className)}
    {...props}
  >
    {@render children?.()}
  </span>
{:else}
  <span
    data-component="Icon.Root"
    bind:this={ref}
    aria-hidden="true"
    class={cx(styles({ size, mirror }), className)}
    {...props}
  >
    {@render children?.()}
  </span>
{/if}
