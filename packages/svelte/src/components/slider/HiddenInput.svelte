<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSliderVariants } from './context'

  interface Props extends Omit<Slider.HiddenInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useSliderVariants()
</script>

<Slider.HiddenInput
  data-component="Slider.HiddenInput"
  bind:ref
  class={cx(tw.slots.hiddenInput(), className)}
  {...props}
/>
