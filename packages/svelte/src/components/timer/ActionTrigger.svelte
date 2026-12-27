<script lang="ts">
  import { Timer } from '@ark-ui/svelte/timer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTimerVariants } from './context'

  interface Props extends Timer.ActionTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTimerVariants()
</script>

<Timer.ActionTrigger
  data-component="Timer.ActionTrigger"
  bind:ref
  class={cx(tw.slots.actionTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Timer.ActionTrigger>
