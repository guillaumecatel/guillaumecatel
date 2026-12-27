<script lang="ts">
  import { Carousel, useCarouselContext } from '@ark-ui/svelte/carousel'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCarouselVariants } from './context'

  /**
   * A slide. Out of view, it is hidden from assistive technologies and
   * inert, so its links and buttons cannot take the focus either. Only once
   * mounted: the server cannot tell which slides are in view, so they all
   * stay reachable until then.
   */
  interface Props extends Carousel.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCarouselVariants()
  const carousel = useCarouselContext()
  const inView = $derived(carousel().isInView(props.index))

  let mounted = $state(false)
  $effect(() => {
    mounted = true
  })
</script>

<Carousel.Item
  data-component="Carousel.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  inert={mounted && !inView}
  {...props}
  aria-hidden={mounted ? props['aria-hidden'] : false}
>
  {@render children?.()}
</Carousel.Item>
