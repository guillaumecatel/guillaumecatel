<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { dataList } from '@guillaumecatel/recipes/components/data-list'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null
    /** Name of the fact; its value is the content. */
    label: string
  }

  let {
    ref = $bindable(null),
    label,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = dataList()
</script>

<div
  data-component="DataList.Item"
  bind:this={ref}
  class={cx(slots.item(), className)}
  {...props}
>
  <dt class={slots.label()}>{label}</dt>
  <dd class={slots.value()}>{@render children?.()}</dd>
</div>
