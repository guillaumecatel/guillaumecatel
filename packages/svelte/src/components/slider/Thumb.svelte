<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSliderVariants } from './context'

  interface Props extends Slider.ThumbProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.Thumb
  data-component="Slider.Thumb"
  bind:ref
  class={cx(tw.slots.thumb(), className)}
  {...props}
>
  {@render children?.()}
</Slider.Thumb>
