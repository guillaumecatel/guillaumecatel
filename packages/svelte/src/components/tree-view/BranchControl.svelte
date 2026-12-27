<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.BranchControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.BranchControl
  data-component="TreeView.BranchControl"
  bind:ref
  class={cx(tw.slots.branchControl(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.BranchControl>
