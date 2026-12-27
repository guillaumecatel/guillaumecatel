<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.TreeProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.Tree
  data-component="TreeView.Tree"
  bind:ref
  class={cx(tw.slots.tree(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.Tree>
