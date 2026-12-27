<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFieldVariants } from './context'

  interface Props extends Field.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFieldVariants()
</script>

<Field.Label
  data-component="Field.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</Field.Label>
