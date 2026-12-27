<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePaginationVariants } from './context'

  interface Props extends Pagination.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePaginationVariants()
</script>

<Pagination.Item
  data-component="Pagination.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.Item>
