<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { type Breakpoint, shell } from '@guillaumecatel/recipes/layout/shell'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import ResizeHandle from './ResizeHandle.svelte'

  /**
   * Side column, at the start (navigation, a file tree) or at the end
   * (details, an outline, a chat); it scrolls on its own. Name it with
   * `aria-label`. `resizable` adds a handle on its inner edge to resize it
   * with the pointer or the keyboard (an Astro page hydrates it in an
   * island); below `minSize` it collapses to `collapsedSize`: icons, where
   * `Label` and `Expanded` adapt, or nothing (`0`).
   */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Side of the body: `start` (default) or `end`. */
    side?: 'start' | 'end'
    /** Breakpoint below which it hides; `false` keeps it on every screen. */
    hideBelow?: Breakpoint | false
    resizable?: boolean
    /**
     * Width in rem. Without it, the `shell.sidebar-width` (or
     * `shell.sidebar-end-width`) token.
     */
    size?: number
    /** Narrowest expanded width, in rem: below it, the sidebar collapses. */
    minSize?: number
    /** Widest width, in rem. */
    maxSize?: number
    /** Collapsed width, in rem: icons, or `0` to hide its content. */
    collapsedSize?: number
    /** Accessible name of the resize handle (“Resize the sidebar”). */
    resizeLabel?: string
  }

  let {
    ref = $bindable(null),
    side = 'start',
    hideBelow = 'lg',
    resizable = false,
    size = $bindable(),
    minSize = 16,
    maxSize = 32,
    collapsedSize = 5.5,
    resizeLabel,
    children,
    class: className,
    style,
    ...props
  }: Props = $props()

  const slots = $derived(
    shell({ side, hideBelow: hideBelow === false ? 'none' : hideBelow }),
  )
  /** Collapsed to nothing: its content leaves the tab order. */
  const hidden = $derived(collapsedSize === 0 && size === 0)
  // Each side has its own variable, so an app can set both early (on <html>).
  const sizeStyle = $derived(
    size === undefined
      ? undefined
      : `--shell-sidebar${side === 'end' ? '-end' : ''}-size: ${size}rem`,
  )
</script>

<aside
  data-component="Shell.Sidebar"
  bind:this={ref}
  data-side={side}
  class={cx(slots.sidebar(), className)}
  style={[sizeStyle, style].filter(Boolean).join('; ') || undefined}
  {...props}
>
  <div
    class={slots.sidebarScroll()}
    inert={hidden}
  >
    {@render children?.()}
  </div>
  {#if resizable}
    <ResizeHandle
      target={ref}
      edge={side === 'start' ? 'end' : 'start'}
      bind:size
      {minSize}
      {maxSize}
      {collapsedSize}
      label={resizeLabel}
    />
  {/if}
</aside>
