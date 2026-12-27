<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useRadioGroupVariants } from './context'

  interface Props extends RadioGroup.ItemControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useRadioGroupVariants()
</script>

<RadioGroup.ItemControl
  data-component="RadioGroup.ItemControl"
  bind:ref
  class={cx(tw.slots.itemControl(), className)}
  {...props}
>
  {@render children?.()}
</RadioGroup.ItemControl>
