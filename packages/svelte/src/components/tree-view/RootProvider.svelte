<script
  lang="ts"
  generics="T extends TreeNode"
>
  import type { TreeNode } from '@ark-ui/svelte/collection'
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { treeView } from '@guillaumecatel/recipes/components/tree-view'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setTreeViewVariants } from './context'

  interface Props extends TreeView.RootProviderProps<T> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = treeView()

  setTreeViewVariants({ slots })
</script>

<TreeView.RootProvider
  data-component="TreeView.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.RootProvider>
