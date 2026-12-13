<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'
  import { cx } from 'tailwind-variants/utils'

  import { setAccordionVariants } from './context'
  import { styles } from './styles'

  interface Props extends Accordion.RootProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    value = $bindable(),
    orientation,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ orientation }))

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
