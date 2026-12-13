<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setCarouselVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Carousel.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    value,
    layout,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ layout }))

  setCarouselVariants({
    get slots() {
      return slots
    },
  })
</script>

<Carousel.RootProvider
  data-component="Carousel.RootProvider"
  bind:ref
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.RootProvider>
