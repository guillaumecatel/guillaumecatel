<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useRatingGroupVariants } from './context'

  interface Props extends RatingGroup.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useRatingGroupVariants()
</script>

<RatingGroup.Item
  data-component="RatingGroup.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</RatingGroup.Item>
