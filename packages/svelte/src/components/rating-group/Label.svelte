<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'
  import { cx } from 'tailwind-variants/utils'

  import { useRatingGroupVariants } from './context'

  interface Props extends RatingGroup.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useRatingGroupVariants()
</script>

<RatingGroup.Label
  data-component="RatingGroup.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</RatingGroup.Label>
