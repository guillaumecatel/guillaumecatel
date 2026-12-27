<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSelectVariants } from './context'

  interface Props extends Select.ItemTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.ItemText
  data-component="Select.ItemText"
  bind:ref
  class={cx(tw.slots.itemText(), className)}
  {...props}
>
  {@render children?.()}
</Select.ItemText>
