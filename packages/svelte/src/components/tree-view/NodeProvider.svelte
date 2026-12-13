<script
  lang="ts"
  generics="T extends TreeNode"
>
  import type { TreeNode } from '@ark-ui/svelte/collection'
  import { TreeView } from '@ark-ui/svelte/tree-view'

  interface Props extends TreeView.NodeProviderProps<T> {}

  let props: Props = $props()
</script>

<TreeView.NodeProvider {...props} />
