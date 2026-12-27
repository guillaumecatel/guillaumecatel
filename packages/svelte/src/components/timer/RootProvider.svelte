<script lang="ts">
  import { Timer } from '@ark-ui/svelte/timer'

  import { timer } from '@guillaumecatel/recipes/components/timer'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setTimerVariants } from './context'

  interface Props extends Timer.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = timer()

  setTimerVariants({ slots })
</script>

<Timer.RootProvider
  data-component="Timer.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Timer.RootProvider>
