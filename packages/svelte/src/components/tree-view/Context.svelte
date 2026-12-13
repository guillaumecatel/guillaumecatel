<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  interface Props extends TreeView.ContextProps {}

  let props: Props = $props()
</script>

<TreeView.Context {...props} />
