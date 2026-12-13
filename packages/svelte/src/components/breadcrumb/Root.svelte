<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Names the navigation, in the language of the page. */
    'aria-label': string
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles().root(), className))
</script>

<nav
  data-component="Breadcrumb.Root"
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</nav>
