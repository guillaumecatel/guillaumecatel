<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePaginationVariants } from './context'

  interface Props extends Pagination.FirstTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePaginationVariants()
</script>

<Pagination.FirstTrigger
  data-component="Pagination.FirstTrigger"
  bind:ref
  class={cx(tw.slots.firstTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.FirstTrigger>
