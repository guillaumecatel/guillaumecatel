<script lang="ts">
  import { Marquee } from '@ark-ui/svelte/marquee'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useMarqueeVariants } from './context'

  interface Props extends Marquee.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useMarqueeVariants()
</script>

<Marquee.Item
  data-component="Marquee.Item"
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Marquee.Item>
