<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFieldVariants } from './context'

  interface Props extends Field.TextareaProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFieldVariants()
</script>

<Field.Textarea
  data-component="Field.Textarea"
  bind:ref
  bind:value
  class={cx(tw.slots.textarea(), className)}
  {...props}
>
  {@render children?.()}
</Field.Textarea>
