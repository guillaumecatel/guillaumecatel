<script
  lang="ts"
  generics="T extends TreeNode"
>
  import type { TreeNode } from '@ark-ui/svelte/collection'
  import { TreeView } from '@ark-ui/svelte/tree-view'
  import { cx } from 'tailwind-variants/utils'

  import { setTreeViewVariants } from './context'
  import { styles } from './styles'

  interface Props extends TreeView.RootProviderProps<T> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
