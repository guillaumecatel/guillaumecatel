<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSliderVariants } from './context'

  interface Props extends Slider.MarkerGroupProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.MarkerGroup
  data-component="Slider.MarkerGroup"
  bind:ref
  class={cx(tw.slots.markerGroup(), className)}
  {...props}
>
  {@render children?.()}
</Slider.MarkerGroup>
