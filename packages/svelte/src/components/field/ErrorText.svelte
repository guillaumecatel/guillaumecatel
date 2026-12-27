<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFieldVariants } from './context'

  interface Props extends Field.ErrorTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFieldVariants()
</script>

<Field.ErrorText
  data-component="Field.ErrorText"
  bind:ref
  class={cx(tw.slots.errorText(), className)}
  {...props}
>
  {@render children?.()}
</Field.ErrorText>
