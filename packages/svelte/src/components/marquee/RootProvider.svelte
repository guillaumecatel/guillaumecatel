<script lang="ts">
  import { Marquee } from '@ark-ui/svelte/marquee'

  import { marquee } from '@guillaumecatel/recipes/components/marquee'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setMarqueeVariants } from './context'

  interface Props extends Marquee.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = marquee()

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
