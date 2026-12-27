<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useRatingGroupVariants } from './context'

  interface Props extends Omit<RatingGroup.HiddenInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useRatingGroupVariants()
</script>

<RatingGroup.HiddenInput
  data-component="RatingGroup.HiddenInput"
  bind:ref
  class={cx(tw.slots.hiddenInput(), className)}
  {...props}
/>
