<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePinInputVariants } from './context'

  interface Props extends PinInput.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePinInputVariants()
</script>

<PinInput.Label
  data-component="PinInput.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</PinInput.Label>
