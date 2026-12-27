<script
  lang="ts"
  generics="T extends TreeNode"
>
  import type { TreeNode } from '@ark-ui/svelte/collection'
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { treeView } from '@guillaumecatel/recipes/components/tree-view'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setTreeViewVariants } from './context'

  interface Props extends TreeView.RootProps<T> {}

  let {
    ref = $bindable(null),
    expandedValue = $bindable(),
    selectedValue = $bindable(),
    focusedValue = $bindable(),
    checkedValue = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = treeView()

  setTreeViewVariants({ slots })
</script>

<TreeView.Root
  data-component="TreeView.Root"
  bind:ref
  bind:expandedValue
  bind:selectedValue
  bind:focusedValue
  bind:checkedValue
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.Root>
