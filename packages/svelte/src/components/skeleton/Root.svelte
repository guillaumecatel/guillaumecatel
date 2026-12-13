<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
    /** Announced to assistive technologies while the content loads. */
    label?: string
  }

  let {
    ref = $bindable(null),
    label = 'Loading',
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = $derived(styles())
</script>

<div
  data-component="Skeleton.Root"
  bind:this={ref}
  role="status"
  class={cx(slots.root(), className)}
  {...props}
>
  <span class={slots.label()}>{label}</span>
  {@render children?.()}
</div>
