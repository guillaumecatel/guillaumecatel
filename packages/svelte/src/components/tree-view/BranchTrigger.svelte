<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.BranchTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.BranchTrigger
  data-component="TreeView.BranchTrigger"
  bind:ref
  class={cx(tw.slots.branchTrigger(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.BranchTrigger>
