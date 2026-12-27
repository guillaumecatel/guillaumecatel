<script lang="ts">
  import { Fieldset } from '@ark-ui/svelte/fieldset'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFieldsetVariants } from './context'

  interface Props extends Fieldset.HelperTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFieldsetVariants()
</script>

<Fieldset.HelperText
  data-component="Fieldset.HelperText"
  bind:ref
  class={cx(tw.slots.helperText(), className)}
  {...props}
>
  {@render children?.()}
</Fieldset.HelperText>
