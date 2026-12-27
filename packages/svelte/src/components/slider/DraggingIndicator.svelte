<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSliderVariants } from './context'

  interface Props extends Slider.DraggingIndicatorProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.DraggingIndicator
  data-component="Slider.DraggingIndicator"
  bind:ref
  class={cx(tw.slots.draggingIndicator(), className)}
  {...props}
/>
