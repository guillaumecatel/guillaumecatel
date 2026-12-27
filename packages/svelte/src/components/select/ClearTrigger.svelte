<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSelectVariants } from './context'

  interface Props extends Select.ClearTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.ClearTrigger
  data-component="Select.ClearTrigger"
  bind:ref
  class={cx(tw.slots.clearTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Select.ClearTrigger>
