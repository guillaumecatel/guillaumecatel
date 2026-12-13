<script
  lang="ts"
  generics="T extends CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Combobox } from '@ark-ui/svelte/combobox'

  interface Props extends Combobox.ContextProps<T> {}

  let props: Props = $props()
</script>

<Combobox.Context {...props} />
