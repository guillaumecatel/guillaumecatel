<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'

  import { pagination } from '@guillaumecatel/recipes/components/pagination'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setPaginationVariants } from './context'

  interface Props
    extends Pagination.RootProviderProps,
      VariantProps<typeof pagination> {}

  let {
    ref = $bindable(null),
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

<Pagination.RootProvider
  data-component="Pagination.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.RootProvider>
