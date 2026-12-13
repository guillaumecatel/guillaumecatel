<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'
  import { cx } from 'tailwind-variants/utils'

  import { useDrawerVariants } from './context'

  interface Props extends Drawer.GrabberIndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.GrabberIndicator
  data-component="Drawer.GrabberIndicator"
  bind:ref
  class={cx(tw.slots.grabberIndicator(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.GrabberIndicator>
