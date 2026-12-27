<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePinInputVariants } from './context'

  interface Props extends Omit<PinInput.InputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = usePinInputVariants()
</script>

<PinInput.Input
  data-component="PinInput.Input"
  bind:ref
  class={cx(tw.slots.input(), className)}
  {...props}
/>
