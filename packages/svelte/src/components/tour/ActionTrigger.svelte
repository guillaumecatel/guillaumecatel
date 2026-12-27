<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTourVariants } from './context'

  interface Props extends Tour.ActionTriggerProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.ActionTrigger
  data-component="Tour.ActionTrigger"
  bind:ref
  class={cx(tw.slots.actionTrigger(), className)}
  {...props}
/>
