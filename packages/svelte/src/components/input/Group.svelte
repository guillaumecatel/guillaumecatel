<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { inputGroup } from '@guillaumecatel/recipes/components/input'
  import { cx } from '@guillaumecatel/recipes/lib/variants'
  import { type InputVariants, input } from '@guillaumecatel/recipes/shared'

  /**
   * The box of a field holding an `Input.Control` and its `Addon`s (a
   * search icon, a clear button), in their order: the box draws the border
   * and the focus ring. A click in the box focuses the input. Its parts need
   * no context, so they compose in Astro pages too.
   */
  interface Props
    extends HTMLAttributes<HTMLDivElement>,
      Omit<InputVariants, 'height'> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    size = 'md',
    variant,
    children,
    class: className,
    onclick,
    ...props
  }: Props = $props()

  /**
   * The input, or an addon that handles its own click (a clear button): the
   * box leaves the focus to it. A click on the box, or on a decorative addon
   * (an icon), focuses the input.
   */
  const INTERACTIVE = 'input, button, a[href], select, textarea, [tabindex]'
  const isInteractive = (target: EventTarget | null) =>
    target instanceof Element && target.closest(INTERACTIVE) !== null
</script>

<!-- biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: a click beside the input focuses it; the keyboard reaches the input itself. -->
<div
  data-component="Input.Group"
  bind:this={ref}
  class={cx(inputGroup().group(), input({ size, variant }), className)}
  onclick={(event) => {
    onclick?.(event)
    if (event.defaultPrevented || isInteractive(event.target)) return
    event.currentTarget.querySelector('input')?.focus()
  }}
  {...props}
>
  {@render children?.()}
</div>
