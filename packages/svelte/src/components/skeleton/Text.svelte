<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { skeleton } from '@guillaumecatel/recipes/components/skeleton'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  type Width = 'full' | 'lg' | 'md' | 'sm'

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    ref?: HTMLSpanElement | null
    /** Text style the lines stand for: their height follows it. */
    variant?:
      | 'heading-xl'
      | 'heading-lg'
      | 'heading-md'
      | 'heading-sm'
      | 'body-lg'
      | 'body-md'
      | 'body-sm'
      | 'label-lg'
      | 'label-md'
      | 'label-sm'
      | 'caption'
    /** Number of lines. */
    lines?: number
    /**
     * Width of the last line; the others fill the width. Defaults to `full`
     * for one line, `lg` for a paragraph.
     */
    width?: Width
  }

  let {
    ref = $bindable(null),
    variant,
    lines = 1,
    width,
    class: className,
    ...props
  }: Props = $props()

  const count = $derived(Math.max(1, Math.floor(lines)))
  const lastWidth = $derived<Width>(width ?? (count > 1 ? 'lg' : 'full'))
  const slots = $derived(skeleton({ variant }))
  /** Width of each line: the last one is `lastWidth` wide. */
  const widths = $derived(
    Array.from(
      { length: count },
      (_, index): Width => (index === count - 1 ? lastWidth : 'full'),
    ),
  )
</script>

<span
  data-component="Skeleton.Text"
  bind:this={ref}
  aria-hidden="true"
  class={cx(slots.text(), className)}
  {...props}
>
  {#each widths as lineWidth, index (index)}
    <span class={slots.line()}>
      <span class={skeleton({ width: lineWidth }).bar()}></span>
    </span>
  {/each}
</span>
