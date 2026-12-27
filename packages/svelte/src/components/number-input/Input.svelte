<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNumberInputVariants } from './context'

  interface Props extends Omit<NumberInput.InputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useNumberInputVariants()
</script>

<NumberInput.Input
  data-component="NumberInput.Input"
  bind:ref
  class={cx(tw.slots.input(), className)}
  {...props}
/>
