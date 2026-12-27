<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.PrevTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.PrevTrigger
  data-component="Carousel.PrevTrigger"
  bind:ref
  class={cx(tw.slots.prevTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.PrevTrigger>
