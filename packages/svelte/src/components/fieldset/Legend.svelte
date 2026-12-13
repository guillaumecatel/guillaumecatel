<script lang="ts">
  import { Fieldset } from '@ark-ui/svelte/fieldset'
  import { cx } from 'tailwind-variants/utils'

  import { useFieldsetVariants } from './context'

  interface Props extends Fieldset.LegendProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFieldsetVariants()
</script>

<Fieldset.Legend
  data-component="Fieldset.Legend"
  bind:ref
  class={cx(tw.slots.legend(), className)}
  {...props}
>
  {@render children?.()}
</Fieldset.Legend>
