<script lang="ts">
  import { Marquee } from '@ark-ui/svelte/marquee'
  import { cx } from 'tailwind-variants/utils'

  import { setMarqueeVariants } from './context'
  import { styles } from './styles'

  interface Props extends Marquee.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setMarqueeVariants({ slots })
</script>

<Marquee.RootProvider
  data-component="Marquee.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Marquee.RootProvider>
