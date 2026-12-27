<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePinInputVariants } from './context'

  interface Props extends PinInput.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePinInputVariants()
</script>

<PinInput.Control
  data-component="PinInput.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</PinInput.Control>
