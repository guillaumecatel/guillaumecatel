<script lang="ts">
  import { Timer } from '@ark-ui/svelte/timer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTimerVariants } from './context'

  interface Props extends Timer.AreaProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTimerVariants()
</script>

<Timer.Area
  data-component="Timer.Area"
  bind:ref
  class={cx(tw.slots.area(), className)}
  {...props}
>
  {@render children?.()}
</Timer.Area>
