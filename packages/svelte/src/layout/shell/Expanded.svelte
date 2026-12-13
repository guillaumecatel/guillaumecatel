<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /**
   * Content of the sidebar shown only while it is expanded (a brand name).
   * It renders no box of its own (`display: contents`).
   */
  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<div
  data-component="Shell.Expanded"
  bind:this={ref}
  class={cx(styles().expanded(), className)}
  {...props}
>
  {@render children?.()}
</div>
