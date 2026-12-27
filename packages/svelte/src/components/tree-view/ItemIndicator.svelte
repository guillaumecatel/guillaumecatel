<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.ItemIndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.ItemIndicator
  data-component="TreeView.ItemIndicator"
  bind:ref
  class={cx(tw.slots.itemIndicator(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.ItemIndicator>
