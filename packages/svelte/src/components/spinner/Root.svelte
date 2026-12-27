<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { spinner } from '@guillaumecatel/recipes/components/spinner'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLAttributes<HTMLSpanElement>,
      VariantProps<typeof spinner> {
    ref?: HTMLSpanElement | null
    /** Announced to assistive technologies. */
    label?: string
  }

  let {
    ref = $bindable(null),
    size,
    tone,
    label = 'Loading',
    class: className,
    ...props
  }: Props = $props()

  const slots = $derived(spinner({ size, tone }))
</script>

<span
  data-component="Spinner.Root"
  bind:this={ref}
  role="status"
  class={cx(slots.root(), className)}
  {...props}
>
  <span
    class={slots.circle()}
    aria-hidden="true"
  ></span>
  <span class={slots.label()}>{label}</span>
</span>
