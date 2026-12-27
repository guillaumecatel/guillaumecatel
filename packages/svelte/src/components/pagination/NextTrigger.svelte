<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePaginationVariants } from './context'

  interface Props extends Pagination.NextTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePaginationVariants()
</script>

<Pagination.NextTrigger
  data-component="Pagination.NextTrigger"
  bind:ref
  class={cx(tw.slots.nextTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.NextTrigger>
