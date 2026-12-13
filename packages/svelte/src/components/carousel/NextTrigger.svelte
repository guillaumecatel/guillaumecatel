<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.NextTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.NextTrigger
  data-component="Carousel.NextTrigger"
  bind:ref
  class={cx(tw.slots.nextTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.NextTrigger>
