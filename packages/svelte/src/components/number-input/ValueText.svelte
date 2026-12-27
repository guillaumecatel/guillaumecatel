<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNumberInputVariants } from './context'

  interface Props extends NumberInput.ValueTextProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useNumberInputVariants()
</script>

<NumberInput.ValueText
  data-component="NumberInput.ValueText"
  bind:ref
  class={cx(tw.slots.valueText(), className)}
  {...props}
/>
