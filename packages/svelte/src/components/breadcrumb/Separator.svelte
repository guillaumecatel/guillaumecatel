<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { breadcrumb } from '@guillaumecatel/recipes/components/breadcrumb'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(breadcrumb().separator(), className))
</script>

<li
  data-component="Breadcrumb.Separator"
  bind:this={ref}
  class={classes}
  role="presentation"
  aria-hidden="true"
  {...props}
>
  {#if children}
    {@render children()}
  {:else}
    /
  {/if}
</li>
