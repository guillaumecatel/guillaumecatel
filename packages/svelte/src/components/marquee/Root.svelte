<script lang="ts">
  import { Marquee } from '@ark-ui/svelte/marquee'

  import { marquee } from '@guillaumecatel/recipes/components/marquee'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setMarqueeVariants } from './context'

  interface Props extends Marquee.RootProps {}

  let {
    ref = $bindable(null),
    paused = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = marquee()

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
