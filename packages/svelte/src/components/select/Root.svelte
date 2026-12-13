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

  interface Props extends Select.RootProps<T>, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    open = $bindable(),
    highlightedValue = $bindable(),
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

<Select.Root
  data-component="Select.Root"
  bind:ref
  bind:value
  bind:open
  bind:highlightedValue
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Select.Root>
