<script lang="ts">
  import { Timer } from '@ark-ui/svelte/timer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTimerVariants } from './context'

  interface Props extends Timer.ItemProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useTimerVariants()
</script>

<Timer.Item
  data-component="Timer.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
/>
