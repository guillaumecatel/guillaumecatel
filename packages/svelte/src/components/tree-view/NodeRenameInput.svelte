<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTreeViewVariants } from './context'

  interface Props extends Omit<TreeView.NodeRenameInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.NodeRenameInput
  data-component="TreeView.NodeRenameInput"
  bind:ref
  class={cx(tw.slots.nodeRenameInput(), className)}
  {...props}
/>
