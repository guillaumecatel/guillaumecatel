<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useRadioGroupVariants } from './context'

  interface Props extends RadioGroup.ItemTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useRadioGroupVariants()
</script>

<RadioGroup.ItemText
  data-component="RadioGroup.ItemText"
  bind:ref
  class={cx(tw.slots.itemText(), className)}
  {...props}
>
  {@render children?.()}
</RadioGroup.ItemText>
