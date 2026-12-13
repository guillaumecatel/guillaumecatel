<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'
  import { cx } from 'tailwind-variants/utils'

  import { useSliderVariants } from './context'

  interface Props extends Slider.MarkerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.Marker
  data-component="Slider.Marker"
  bind:ref
  class={cx(tw.slots.marker(), className)}
  {...props}
>
  {@render children?.()}
</Slider.Marker>
