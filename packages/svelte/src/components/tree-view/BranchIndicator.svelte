<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'
  import { cx } from 'tailwind-variants/utils'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.BranchIndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.BranchIndicator
  data-component="TreeView.BranchIndicator"
  bind:ref
  class={cx(tw.slots.branchIndicator(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.BranchIndicator>
