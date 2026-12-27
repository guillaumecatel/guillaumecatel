<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.NodeCheckboxProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.NodeCheckbox
  data-component="TreeView.NodeCheckbox"
  bind:ref
  class={cx(tw.slots.nodeCheckbox(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.NodeCheckbox>
