<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.ItemGroupProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.ItemGroup
  data-component="Carousel.ItemGroup"
  bind:ref
  class={cx(tw.slots.itemGroup(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.ItemGroup>
