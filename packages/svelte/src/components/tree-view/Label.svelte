<script lang="ts">
  import { TreeView } from '@ark-ui/svelte/tree-view'
  import { cx } from 'tailwind-variants/utils'

  import { useTreeViewVariants } from './context'

  interface Props extends TreeView.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTreeViewVariants()
</script>

<TreeView.Label
  data-component="TreeView.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</TreeView.Label>
