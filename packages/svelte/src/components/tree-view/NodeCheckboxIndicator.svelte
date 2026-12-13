<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  interface Props extends TreeView.NodeCheckboxIndicatorProps {}

  let props: Props = $props()
</script>

<TreeView.NodeCheckboxIndicator {...props} />
