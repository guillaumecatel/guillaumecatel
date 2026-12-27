<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSliderVariants } from './context'

  interface Props extends Slider.RangeProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.Range
  data-component="Slider.Range"
  bind:ref
  class={cx(tw.slots.range(), className)}
  {...props}
>
  {@render children?.()}
</Slider.Range>
