<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFieldVariants } from './context'

  interface Props extends Field.SelectProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFieldVariants()
</script>

<Field.Select
  data-component="Field.Select"
  bind:ref
  bind:value
  class={cx(tw.slots.select(), className)}
  {...props}
>
  {@render children?.()}
</Field.Select>
