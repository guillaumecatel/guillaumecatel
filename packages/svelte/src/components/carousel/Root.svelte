<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'

  import { carousel } from '@guillaumecatel/recipes/components/carousel'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setCarouselVariants } from './context'

  interface Props extends Carousel.RootProps, VariantProps<typeof carousel> {}

  let {
    ref = $bindable(null),
    page = $bindable(),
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

<Carousel.Root
  data-component="Carousel.Root"
  bind:ref
  bind:page
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.Root>
