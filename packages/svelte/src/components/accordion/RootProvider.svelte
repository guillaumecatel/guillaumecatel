<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'

  import { accordion } from '@guillaumecatel/recipes/components/accordion'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setAccordionVariants } from './context'

  interface Props extends Accordion.RootProviderProps {}

  let {
    ref = $bindable(null),
    value,
    children,
    class: className,
    ...props
  }: Props = $props()

  // Ark UI does not expose the orientation on the accordion API: read it
  // from the root props so the style variant follows `useAccordion`.
  const orientation = $derived(
    value().getRootProps()['data-orientation'] as
      | 'horizontal'
      | 'vertical'
      | undefined,
  )
  const slots = $derived(accordion({ orientation }))

  setAccordionVariants({
    get slots() {
      return slots
    },
  })
</script>

<Accordion.RootProvider
  data-component="Accordion.RootProvider"
  bind:ref
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Accordion.RootProvider>
