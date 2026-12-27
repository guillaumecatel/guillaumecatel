<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTourVariants } from './context'

  interface Props extends Tour.ProgressTextProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.ProgressText
  data-component="Tour.ProgressText"
  bind:ref
  class={cx(tw.slots.progressText(), className)}
  {...props}
/>
