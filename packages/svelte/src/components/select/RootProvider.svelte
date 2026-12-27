<script
  lang="ts"
  generics="T extends CollectionItem = CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Select } from '@ark-ui/svelte/select'

  import { select } from '@guillaumecatel/recipes/components/select'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setSelectVariants } from './context'

  interface Props
    extends Select.RootProviderProps<T>,
      VariantProps<typeof select> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(select({ size }))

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
