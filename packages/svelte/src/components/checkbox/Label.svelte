<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCheckboxVariants } from './context'

  interface Props extends Checkbox.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCheckboxVariants()
</script>

<Checkbox.Label
  data-component="Checkbox.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Label>
