<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.ProgressTextProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.ProgressText
  data-component="Carousel.ProgressText"
  bind:ref
  class={cx(tw.slots.progressText(), className)}
  {...props}
/>
