<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLUListElement>,
      VariantProps<typeof styles> {
    ref?: HTMLUListElement | null
  }

  let {
    ref = $bindable(null),
    layout,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<ul
  data-component="Nav.List"
  bind:this={ref}
  class={cx(styles({ layout }).list(), className)}
  {...props}
>
  {@render children?.()}
</ul>
