<script
  lang="ts"
  generics="T extends CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Listbox } from '@ark-ui/svelte/listbox'
  import { cx } from 'tailwind-variants/utils'

  import { setListboxVariants } from './context'
  import { styles } from './styles'

  interface Props extends Listbox.RootProps<T> {}

  let {
    highlightedValue = $bindable(),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
