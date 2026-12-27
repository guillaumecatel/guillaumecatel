<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSliderVariants } from './context'

  interface Props extends Slider.ValueTextProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.ValueText
  data-component="Slider.ValueText"
  bind:ref
  class={cx(tw.slots.valueText(), className)}
  {...props}
/>
