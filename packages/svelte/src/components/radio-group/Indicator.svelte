<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useRadioGroupVariants } from './context'

  interface Props extends RadioGroup.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useRadioGroupVariants()
</script>

<RadioGroup.Indicator
  data-component="RadioGroup.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</RadioGroup.Indicator>
