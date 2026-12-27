<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTourVariants } from './context'

  interface Props extends Tour.TitleProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.Title
  data-component="Tour.Title"
  bind:ref
  class={cx(tw.slots.title(), className)}
  {...props}
/>
