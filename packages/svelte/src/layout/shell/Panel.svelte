<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { shell } from '@guillaumecatel/recipes/layout/shell'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import ResizeHandle from './ResizeHandle.svelte'

  /**
   * Panel under the `Main` area, in a `Content` column (a terminal, logs,
   * problems); it scrolls on its own. Name it with `aria-label`. `resizable`
   * adds a handle on its top edge: drag it, or use the arrows (Up grows),
   * Home collapses, End raises it, Enter toggles. Collapsed to `0`, its
   * content leaves the tab order.
   */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'section' | 'div' | 'aside'
    resizable?: boolean
    /** Height in rem. Without it, the `shell.panel-height` token. */
    size?: number
    /** Lowest expanded height, in rem: below it, the panel collapses. */
    minSize?: number
    /** Highest height, in rem. */
    maxSize?: number
    /** Collapsed height, in rem: `0` hides its content. */
    collapsedSize?: number
    /** Accessible name of the resize handle (“Resize the panel”). */
    resizeLabel?: string
  }

  let {
    ref = $bindable(null),
    as = 'section',
    resizable = false,
    size = $bindable(),
    minSize = 6,
    maxSize = 40,
    collapsedSize = 0,
    resizeLabel,
    children,
    class: className,
    style,
    ...props
  }: Props = $props()

  const slots = shell()
  const hidden = $derived(collapsedSize === 0 && size === 0)
  const sizeStyle = $derived(
    size === undefined ? undefined : `--shell-panel-size: ${size}rem`,
  )
</script>

<svelte:element
  this={as}
  data-component="Shell.Panel"
  bind:this={ref}
  class={cx(slots.panel(), className)}
  style={[sizeStyle, style].filter(Boolean).join('; ') || undefined}
  {...props}
>
  <!-- In the tab order, so the keyboard scrolls logs without a control (WCAG
       2.1.1): Safari does not focus a scroll area on its own. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    class={slots.panelScroll()}
    inert={hidden}
    tabindex={0}
  >
    {@render children?.()}
  </div>
  {#if resizable}
    <ResizeHandle
      target={ref}
      edge="top"
      bind:size
      {minSize}
      {maxSize}
      {collapsedSize}
      label={resizeLabel}
    />
  {/if}
</svelte:element>
