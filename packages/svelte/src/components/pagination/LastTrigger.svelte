<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePaginationVariants } from './context'

  interface Props extends Pagination.LastTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePaginationVariants()
</script>

<Pagination.LastTrigger
  data-component="Pagination.LastTrigger"
  bind:ref
  class={cx(tw.slots.lastTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.LastTrigger>
