<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'
  import { cx } from 'tailwind-variants/utils'

  import { useSliderVariants } from './context'

  interface Props extends Slider.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.Control
  data-component="Slider.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</Slider.Control>
