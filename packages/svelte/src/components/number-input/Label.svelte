<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNumberInputVariants } from './context'

  interface Props extends NumberInput.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNumberInputVariants()
</script>

<NumberInput.Label
  data-component="NumberInput.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</NumberInput.Label>
