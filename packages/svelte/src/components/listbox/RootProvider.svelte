<script
  lang="ts"
  generics="T extends CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Listbox } from '@ark-ui/svelte/listbox'
  import { cx } from 'tailwind-variants/utils'

  import { setListboxVariants } from './context'
  import { styles } from './styles'

  interface Props extends Listbox.RootProviderProps<T> {}

  let { children, class: className, ...props }: Props = $props()

  const slots = styles()

  setListboxVariants({ slots })
</script>

<Listbox.RootProvider
  data-component="Listbox.RootProvider"
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Listbox.RootProvider>
