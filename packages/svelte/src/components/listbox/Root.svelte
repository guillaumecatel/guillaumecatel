<script
  lang="ts"
  generics="T extends CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Listbox } from '@ark-ui/svelte/listbox'

  import { listbox } from '@guillaumecatel/recipes/components/listbox'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setListboxVariants } from './context'

  interface Props extends Listbox.RootProps<T> {}

  let {
    highlightedValue = $bindable(),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = listbox()

  setListboxVariants({ slots })
</script>

<Listbox.Root
  data-component="Listbox.Root"
  bind:highlightedValue
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Listbox.Root>
