<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.AutoplayIndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.AutoplayIndicator
  data-component="Carousel.AutoplayIndicator"
  bind:ref
  class={cx(tw.slots.autoplayIndicator(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.AutoplayIndicator>
