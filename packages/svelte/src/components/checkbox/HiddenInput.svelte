<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCheckboxVariants } from './context'

  interface Props extends Omit<Checkbox.HiddenInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useCheckboxVariants()
</script>

<Checkbox.HiddenInput
  data-component="Checkbox.HiddenInput"
  bind:ref
  class={cx(tw.slots.hiddenInput(), className)}
  {...props}
/>
