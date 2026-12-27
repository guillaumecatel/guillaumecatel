<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { icon } from '@guillaumecatel/recipes/components/icon'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLSpanElement>,
      VariantProps<typeof icon> {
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
    class={cx(icon({ size, mirror }), className)}
    {...props}
  >
    {@render children?.()}
  </span>
{:else}
  <span
    data-component="Icon.Root"
    bind:this={ref}
    aria-hidden="true"
    class={cx(icon({ size, mirror }), className)}
    {...props}
  >
    {@render children?.()}
  </span>
{/if}
