<script lang="ts">
  import { Marquee } from '@ark-ui/svelte/marquee'
  import { cx } from 'tailwind-variants/utils'

  import { setMarqueeVariants } from './context'
  import { styles } from './styles'

  interface Props extends Marquee.RootProps {}

  let {
    ref = $bindable(null),
    paused = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setMarqueeVariants({ slots })
</script>

<Marquee.Root
  data-component="Marquee.Root"
  bind:ref
  bind:paused
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Marquee.Root>
