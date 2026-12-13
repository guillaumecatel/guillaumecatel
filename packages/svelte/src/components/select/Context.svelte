<script
  lang="ts"
  generics="T extends CollectionItem = CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Select } from '@ark-ui/svelte/select'

  interface Props extends Select.ContextProps<T> {}

  let props: Props = $props()
</script>

<Select.Context {...props} />
