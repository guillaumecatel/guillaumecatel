<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useEditableVariants } from './context'

  interface Props extends Omit<Editable.InputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useEditableVariants()
</script>

<Editable.Input
  data-component="Editable.Input"
  bind:ref
  class={cx(tw.slots.input(), className)}
  {...props}
/>
