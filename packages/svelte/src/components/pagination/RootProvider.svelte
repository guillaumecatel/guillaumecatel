<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setPaginationVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Pagination.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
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

<Pagination.RootProvider
  data-component="Pagination.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.RootProvider>
