<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSelectVariants } from './context'

  interface Props extends Select.ValueTextProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.ValueText
  data-component="Select.ValueText"
  bind:ref
  class={cx(tw.slots.valueText(), className)}
  {...props}
/>
