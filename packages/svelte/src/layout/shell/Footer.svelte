<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { shell } from '@guillaumecatel/recipes/layout/shell'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  /**
   * Bottom of the frame (a player, a tab bar): always in view, the body
   * scrolling above it. `expanded`, it fills the frame (a player opened in
   * full): make the header and the body `inert` meanwhile.
   */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    expanded?: boolean
  }

  let {
    ref = $bindable(null),
    expanded = false,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<div
  data-component="Shell.Footer"
  bind:this={ref}
  data-expanded={expanded ? '' : undefined}
  class={cx(shell({ expanded }).footer(), className)}
  {...props}
>
  {@render children?.()}
</div>
