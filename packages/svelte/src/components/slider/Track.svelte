<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSliderVariants } from './context'

  interface Props extends Slider.TrackProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.Track
  data-component="Slider.Track"
  bind:ref
  class={cx(tw.slots.track(), className)}
  {...props}
>
  {@render children?.()}
</Slider.Track>
