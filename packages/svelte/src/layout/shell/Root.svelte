<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /** Frame of the application, the height of the viewport. */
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
  data-component="Shell.Root"
  bind:this={ref}
  class={cx(styles().root(), className)}
  {...props}
>
  {@render children?.()}
</div>
