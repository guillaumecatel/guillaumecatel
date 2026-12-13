<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /** Top bar, above the body. */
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

<header
  data-component="Shell.Header"
  bind:this={ref}
  class={cx(styles().header(), className)}
  {...props}
>
  {@render children?.()}
</header>
