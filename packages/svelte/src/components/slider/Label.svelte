<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'
  import { cx } from 'tailwind-variants/utils'

  import { useSliderVariants } from './context'

  interface Props extends Slider.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.Label
  data-component="Slider.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</Slider.Label>
