<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useAccordionVariants } from './context'

  interface Props extends Accordion.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useAccordionVariants()
</script>

<Accordion.Item
  data-component="Accordion.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Accordion.Item>
