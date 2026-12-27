<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePaginationVariants } from './context'

  interface Props extends Pagination.PrevTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePaginationVariants()
</script>

<Pagination.PrevTrigger
  data-component="Pagination.PrevTrigger"
  bind:ref
  class={cx(tw.slots.prevTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.PrevTrigger>
