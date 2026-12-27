<script lang="ts">
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useToggleGroupVariants } from './context'

  interface Props extends ToggleGroup.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useToggleGroupVariants()
</script>

<ToggleGroup.Item
  data-component="ToggleGroup.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</ToggleGroup.Item>
