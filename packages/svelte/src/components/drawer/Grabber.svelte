<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDrawerVariants } from './context'

  interface Props extends Drawer.GrabberProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.Grabber
  data-component="Drawer.Grabber"
  bind:ref
  class={cx(tw.slots.grabber(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.Grabber>
