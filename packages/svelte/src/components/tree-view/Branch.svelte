<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'
  import { cx } from 'tailwind-variants/utils'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.BranchProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.Branch
  data-component="TreeView.Branch"
  bind:ref
  class={cx(tw.slots.branch(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.Branch>
