<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCheckboxVariants } from './context'

  interface Props extends Checkbox.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCheckboxVariants()
</script>

<Checkbox.Indicator
  data-component="Checkbox.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Indicator>
