<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFieldVariants } from './context'

  interface Props extends Field.HelperTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFieldVariants()
</script>

<Field.HelperText
  data-component="Field.HelperText"
  bind:ref
  class={cx(tw.slots.helperText(), className)}
  {...props}
>
  {@render children?.()}
</Field.HelperText>
