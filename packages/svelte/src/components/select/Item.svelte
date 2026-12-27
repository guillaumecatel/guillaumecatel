<script
  lang="ts"
  generics="T extends CollectionItem = CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Select } from '@ark-ui/svelte/select'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSelectVariants } from './context'

  interface Props extends Select.ItemProps<T> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.Item
  data-component="Select.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Select.Item>
