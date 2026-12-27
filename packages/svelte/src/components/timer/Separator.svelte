<script lang="ts">
  import { Timer } from '@ark-ui/svelte/timer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTimerVariants } from './context'

  interface Props extends Timer.SeparatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTimerVariants()
</script>

<Timer.Separator
  data-component="Timer.Separator"
  bind:ref
  class={cx(tw.slots.separator(), className)}
  {...props}
>
  {@render children?.()}
</Timer.Separator>
