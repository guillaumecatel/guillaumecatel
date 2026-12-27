<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'

  import { ratingGroup } from '@guillaumecatel/recipes/components/rating-group'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setRatingGroupVariants } from './context'

  interface Props
    extends RatingGroup.RootProviderProps,
      VariantProps<typeof ratingGroup> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(ratingGroup({ size }))

  setRatingGroupVariants({
    get slots() {
      return slots
    },
  })
</script>

<RatingGroup.RootProvider
  data-component="RatingGroup.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</RatingGroup.RootProvider>
