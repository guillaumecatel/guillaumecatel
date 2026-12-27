<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'

  import { carousel } from '@guillaumecatel/recipes/components/carousel'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setCarouselVariants } from './context'

  interface Props
    extends Carousel.RootProviderProps,
      VariantProps<typeof carousel> {}

  let {
    ref = $bindable(null),
    value,
    layout,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = $derived(carousel({ layout }))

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
