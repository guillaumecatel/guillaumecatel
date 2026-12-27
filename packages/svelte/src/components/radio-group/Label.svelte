<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useRadioGroupVariants } from './context'

  interface Props extends RadioGroup.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useRadioGroupVariants()
</script>

<RadioGroup.Label
  data-component="RadioGroup.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</RadioGroup.Label>
