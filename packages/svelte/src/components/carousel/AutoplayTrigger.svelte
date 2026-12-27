<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.AutoplayTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.AutoplayTrigger
  data-component="Carousel.AutoplayTrigger"
  bind:ref
  class={cx(tw.slots.autoplayTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.AutoplayTrigger>
