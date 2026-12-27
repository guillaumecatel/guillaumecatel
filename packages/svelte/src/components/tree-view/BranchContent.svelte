<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.BranchContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.BranchContent
  data-component="TreeView.BranchContent"
  bind:ref
  class={cx(tw.slots.branchContent(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.BranchContent>
