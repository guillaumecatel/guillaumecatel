<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.IndicatorGroupProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.IndicatorGroup
  data-component="Carousel.IndicatorGroup"
  bind:ref
  class={cx(tw.slots.indicatorGroup(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.IndicatorGroup>
