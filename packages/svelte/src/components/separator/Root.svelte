<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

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
    class={cx(styles({ orientation }), className)}
    {...props}
  ></div>
{:else}
  <!-- <hr> has the separator role; vertical separators announce their orientation. -->
  <hr
    data-component="Separator.Root"
    bind:this={ref}
    aria-orientation={orientation === 'vertical' ? 'vertical' : undefined}
    data-orientation={orientation}
    class={cx(styles({ orientation }), className)}
    {...props}
  >
{/if}
