<script lang="ts">
  import { Marquee } from '@ark-ui/svelte/marquee'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMarqueeVariants } from './context'

  interface Props extends Marquee.EdgeProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMarqueeVariants()
</script>

<Marquee.Edge
  data-component="Marquee.Edge"
  bind:ref
  class={cx(tw.slots.edge(), className)}
  {...props}
>
  {@render children?.()}
</Marquee.Edge>
