<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFieldVariants } from './context'

  interface Props extends Omit<Field.InputProps, 'children'> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    ...props
  }: Props = $props()

  const tw = useFieldVariants()
</script>

<Field.Input
  data-component="Field.Input"
  bind:ref
  bind:value
  class={cx(tw.slots.input(), className)}
  {...props}
/>
