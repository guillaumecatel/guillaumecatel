<script
  lang="ts"
  generics="T extends CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { combobox } from '@guillaumecatel/recipes/components/combobox'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setComboboxVariants } from './context'

  interface Props
    extends Combobox.RootProviderProps<T>,
      VariantProps<typeof combobox> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    variant,
    ...props
  }: Props = $props()

  const slots = $derived(combobox({ size, variant }))

  setComboboxVariants({
    get slots() {
      return slots
    },
  })
</script>

<Combobox.RootProvider
  data-component="Combobox.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.RootProvider>
