<script lang="ts">
  import { Timer } from '@ark-ui/svelte/timer'
  import { cx } from 'tailwind-variants/utils'

  import { setTimerVariants } from './context'
  import { styles } from './styles'

  interface Props extends Timer.RootProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setTimerVariants({ slots })
</script>

<Timer.Root
  data-component="Timer.Root"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Timer.Root>
