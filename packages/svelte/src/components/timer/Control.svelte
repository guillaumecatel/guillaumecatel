<script lang="ts">
  import { Timer } from '@ark-ui/svelte/timer'
  import { cx } from 'tailwind-variants/utils'

  import { useTimerVariants } from './context'

  interface Props extends Timer.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTimerVariants()
</script>

<Timer.Control
  data-component="Timer.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</Timer.Control>
