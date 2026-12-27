<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.BranchTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.BranchText
  data-component="TreeView.BranchText"
  bind:ref
  class={cx(tw.slots.branchText(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.BranchText>
