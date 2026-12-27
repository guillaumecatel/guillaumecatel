<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNumberInputVariants } from './context'

  interface Props extends NumberInput.IncrementTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNumberInputVariants()
</script>

<NumberInput.IncrementTrigger
  data-component="NumberInput.IncrementTrigger"
  bind:ref
  class={cx(tw.slots.incrementTrigger(), className)}
  {...props}
>
  {@render children?.()}
</NumberInput.IncrementTrigger>
