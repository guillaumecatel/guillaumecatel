<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.BranchIndentGuideProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.BranchIndentGuide
  data-component="TreeView.BranchIndentGuide"
  bind:ref
  class={cx(tw.slots.branchIndentGuide(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.BranchIndentGuide>
