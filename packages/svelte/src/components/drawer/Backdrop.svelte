<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDrawerVariants } from './context'

  interface Props extends Drawer.BackdropProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.Backdrop
  data-component="Drawer.Backdrop"
  bind:ref
  class={cx(tw.slots.backdrop(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.Backdrop>
