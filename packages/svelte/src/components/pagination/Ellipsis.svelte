<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePaginationVariants } from './context'

  interface Props extends Pagination.EllipsisProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePaginationVariants()
</script>

<Pagination.Ellipsis
  data-component="Pagination.Ellipsis"
  bind:ref
  class={cx(tw.slots.ellipsis(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.Ellipsis>
