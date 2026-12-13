<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /** Column of the body between the sidebars: `Main` above a `Panel`. */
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

<div
  data-component="Shell.Content"
  bind:this={ref}
  class={cx(styles().content(), className)}
  {...props}
>
  {@render children?.()}
</div>
