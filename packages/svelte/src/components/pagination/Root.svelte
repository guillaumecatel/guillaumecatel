<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setPaginationVariants } from './context'
  import { styles } from './styles'

  interface Props extends Pagination.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    page = $bindable(),
    pageSize = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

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
