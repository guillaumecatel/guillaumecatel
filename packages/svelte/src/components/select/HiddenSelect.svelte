<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSelectVariants } from './context'

  interface Props extends Omit<Select.HiddenSelectProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.HiddenSelect
  data-component="Select.HiddenSelect"
  bind:ref
  class={cx(tw.slots.hiddenSelect(), className)}
  {...props}
/>
