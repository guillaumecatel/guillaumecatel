<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  interface Props extends TreeView.NodeContextProps {}

  let props: Props = $props()
</script>

<TreeView.NodeContext {...props} />
