<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePinInputVariants } from './context'

  interface Props extends Omit<PinInput.HiddenInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = usePinInputVariants()
</script>

<PinInput.HiddenInput
  data-component="PinInput.HiddenInput"
  bind:ref
  class={cx(tw.slots.hiddenInput(), className)}
  {...props}
/>
