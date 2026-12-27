<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'

  import { accordion } from '@guillaumecatel/recipes/components/accordion'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setAccordionVariants } from './context'

  interface Props extends Accordion.RootProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    value = $bindable(),
    orientation,
    ...props
  }: Props = $props()

  const slots = $derived(accordion({ orientation }))

  setAccordionVariants({
    get slots() {
      return slots
    },
  })
</script>

<Accordion.Root
  data-component="Accordion.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {orientation}
  {...props}
>
  {@render children?.()}
</Accordion.Root>
