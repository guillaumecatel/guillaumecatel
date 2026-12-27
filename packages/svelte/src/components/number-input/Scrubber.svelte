<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useNumberInputVariants } from './context'

  interface Props extends NumberInput.ScrubberProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useNumberInputVariants()
</script>

<NumberInput.Scrubber
  data-component="NumberInput.Scrubber"
  bind:ref
  class={cx(tw.slots.scrubber(), className)}
  {...props}
>
  {@render children?.()}
</NumberInput.Scrubber>
