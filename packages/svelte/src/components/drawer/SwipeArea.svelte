<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDrawerVariants } from './context'

  /**
   * Where a swipe opens the drawer from: an empty strip at an edge of the
   * screen, hidden from assistive technologies, or what it wraps (a mini
   * player), which stays exposed to them.
   */
  interface Props extends Drawer.SwipeAreaProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.SwipeArea
  data-component="Drawer.SwipeArea"
  bind:ref
  aria-hidden={children ? 'false' : 'true'}
  class={cx(tw.slots.swipeArea(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.SwipeArea>
