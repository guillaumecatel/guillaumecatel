<script
  lang="ts"
  generics="T extends TreeNode"
>
  import type { TreeNode } from '@ark-ui/svelte/collection'
  import { TreeView } from '@ark-ui/svelte/tree-view'
  import { cx } from 'tailwind-variants/utils'

  import { setTreeViewVariants } from './context'
  import { styles } from './styles'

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

  const slots = styles()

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
