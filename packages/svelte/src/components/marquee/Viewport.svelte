<script lang="ts">
  import { Marquee } from '@ark-ui/svelte/marquee'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMarqueeVariants } from './context'

  interface Props extends Marquee.ViewportProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMarqueeVariants()
</script>

<Marquee.Viewport
  data-component="Marquee.Viewport"
  bind:ref
  class={cx(tw.slots.viewport(), className)}
  {...props}
>
  {@render children?.()}
</Marquee.Viewport>
