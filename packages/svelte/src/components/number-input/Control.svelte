<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNumberInputVariants } from './context'

  interface Props extends NumberInput.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNumberInputVariants()
</script>

<NumberInput.Control
  data-component="NumberInput.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</NumberInput.Control>
