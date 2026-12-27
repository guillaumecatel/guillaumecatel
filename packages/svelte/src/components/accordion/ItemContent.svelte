<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useAccordionVariants } from './context'

  interface Props extends Accordion.ItemContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useAccordionVariants()
</script>

<Accordion.ItemContent
  data-component="Accordion.ItemContent"
  bind:ref
  class={cx(tw.slots.itemContent(), className)}
  {...props}
>
  {@render children?.()}
</Accordion.ItemContent>
