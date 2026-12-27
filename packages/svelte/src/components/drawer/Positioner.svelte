<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDrawerVariants } from './context'

  interface Props extends Drawer.PositionerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.Positioner
  data-component="Drawer.Positioner"
  bind:ref
  class={cx(tw.slots.positioner(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.Positioner>
