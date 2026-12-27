<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useRadioGroupVariants } from './context'

  interface Props extends Omit<RadioGroup.ItemHiddenInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useRadioGroupVariants()
</script>

<RadioGroup.ItemHiddenInput
  data-component="RadioGroup.ItemHiddenInput"
  bind:ref
  class={cx(tw.slots.itemHiddenInput(), className)}
  {...props}
/>
