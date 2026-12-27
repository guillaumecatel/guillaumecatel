<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'

  import { pagination } from '@guillaumecatel/recipes/components/pagination'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setPaginationVariants } from './context'

  interface Props
    extends Pagination.RootProps,
      VariantProps<typeof pagination> {}

  let {
    ref = $bindable(null),
    page = $bindable(),
    pageSize = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(pagination({ size }))

  setPaginationVariants({
    get slots() {
      return slots
    },
  })
</script>

<Pagination.Root
  data-component="Pagination.Root"
  bind:ref
  bind:page
  bind:pageSize
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.Root>
