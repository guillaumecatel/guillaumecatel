<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNumberInputVariants } from './context'

  interface Props extends NumberInput.DecrementTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNumberInputVariants()
</script>

<NumberInput.DecrementTrigger
  data-component="NumberInput.DecrementTrigger"
  bind:ref
  class={cx(tw.slots.decrementTrigger(), className)}
  {...props}
>
  {@render children?.()}
</NumberInput.DecrementTrigger>
