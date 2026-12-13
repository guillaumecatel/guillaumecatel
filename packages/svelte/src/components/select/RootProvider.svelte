<script
  lang="ts"
  generics="T extends CollectionItem = CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Select } from '@ark-ui/svelte/select'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setSelectVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Select.RootProviderProps<T>,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setSelectVariants({
    get slots() {
      return slots
    },
  })
</script>

<Select.RootProvider
  data-component="Select.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Select.RootProvider>
