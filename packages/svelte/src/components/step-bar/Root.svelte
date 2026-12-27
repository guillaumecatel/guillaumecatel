<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { stepBar } from '@guillaumecatel/recipes/components/step-bar'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    ref?: HTMLDivElement | null
    /** Says it in words, for assistive technologies ("Step 2 of 5"). */
    label: string
    /** Number of steps. */
    count: number
    /** Current step, from 1. */
    value: number
  }

  let {
    ref = $bindable(null),
    label,
    count,
    value,
    class: className,
    ...props
  }: Props = $props()

  const slots = stepBar()
</script>

<!-- One picture with its text: the marks say nothing one by one. -->
<div
  data-component="StepBar.Root"
  bind:this={ref}
  role="img"
  aria-label={label}
  class={cx(slots.root(), className)}
  {...props}
>
  {#each { length: count }, index}
    <span
      class={slots.step()}
      data-state={index < value ? 'complete' : 'incomplete'}
    ></span>
  {/each}
</div>
