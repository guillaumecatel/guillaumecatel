<script lang="ts">
  import type { HTMLLiAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLLiAttributes {
    ref?: HTMLLIElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<li
  data-component="Nav.Item"
  bind:this={ref}
  class={cx(styles().item(), className)}
  {...props}
>
  {@render children?.()}
</li>
