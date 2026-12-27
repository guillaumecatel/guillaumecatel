<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { separator } from '@guillaumecatel/recipes/components/separator'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    orientation?: 'horizontal' | 'vertical'
    /** A decorative separator is hidden from assistive technologies. */
    decorative?: boolean
  }

  let {
    ref = $bindable(null),
    orientation = 'horizontal',
    decorative = false,
    class: className,
    ...props
  }: Props = $props()
</script>

{#if decorative}
  <div
    data-component="Separator.Root"
    bind:this={ref}
    role="none"
    data-orientation={orientation}
    class={cx(separator({ orientation }), className)}
    {...props}
  ></div>
{:else}
  <!-- <hr> has the separator role; vertical separators announce their orientation. -->
  <hr
    data-component="Separator.Root"
    bind:this={ref}
    aria-orientation={orientation === 'vertical' ? 'vertical' : undefined}
    data-orientation={orientation}
    class={cx(separator({ orientation }), className)}
    {...props}
  >
{/if}
