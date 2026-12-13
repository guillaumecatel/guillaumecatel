<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /** Main area: it scrolls on its own. */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<main
  data-component="Shell.Main"
  bind:this={ref}
  class={cx(styles().main(), className)}
  {...props}
>
  {@render children?.()}
</main>
