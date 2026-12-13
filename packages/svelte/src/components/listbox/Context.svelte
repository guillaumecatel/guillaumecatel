<script
  lang="ts"
  generics="T extends CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Listbox } from '@ark-ui/svelte/listbox'

  interface Props extends Listbox.ContextProps<T> {}

  let props: Props = $props()
</script>

<Listbox.Context {...props} />
