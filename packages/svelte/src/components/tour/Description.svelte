<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTourVariants } from './context'

  interface Props extends Tour.DescriptionProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.Description
  data-component="Tour.Description"
  bind:ref
  class={cx(tw.slots.description(), className)}
  {...props}
/>
