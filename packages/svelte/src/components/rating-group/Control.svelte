<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useRatingGroupVariants } from './context'

  interface Props extends RatingGroup.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useRatingGroupVariants()
</script>

<RatingGroup.Control
  data-component="RatingGroup.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</RatingGroup.Control>
