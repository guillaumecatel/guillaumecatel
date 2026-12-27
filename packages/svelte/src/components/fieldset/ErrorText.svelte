<script lang="ts">
  import { Fieldset } from '@ark-ui/svelte/fieldset'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFieldsetVariants } from './context'

  interface Props extends Fieldset.ErrorTextProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFieldsetVariants()
</script>

<Fieldset.ErrorText
  data-component="Fieldset.ErrorText"
  bind:ref
  class={cx(tw.slots.errorText(), className)}
  {...props}
>
  {@render children?.()}
</Fieldset.ErrorText>
