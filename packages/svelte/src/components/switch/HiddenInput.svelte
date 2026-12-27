<script lang="ts">
  import { Switch } from '@ark-ui/svelte/switch'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSwitchVariants } from './context'

  interface Props extends Omit<Switch.HiddenInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useSwitchVariants()
</script>

<Switch.HiddenInput
  data-component="Switch.HiddenInput"
  bind:ref
  class={cx(tw.slots.hiddenInput(), className)}
  {...props}
/>
