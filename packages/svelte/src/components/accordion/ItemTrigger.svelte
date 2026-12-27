<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useAccordionVariants } from './context'

  interface Props extends Accordion.ItemTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useAccordionVariants()
</script>

<Accordion.ItemTrigger
  data-component="Accordion.ItemTrigger"
  bind:ref
  class={cx(tw.slots.itemTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Accordion.ItemTrigger>
