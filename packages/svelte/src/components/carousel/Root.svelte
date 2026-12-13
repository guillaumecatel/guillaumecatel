<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setCarouselVariants } from './context'
  import { styles } from './styles'

  interface Props extends Carousel.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    page = $bindable(),
    layout,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ layout }))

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
