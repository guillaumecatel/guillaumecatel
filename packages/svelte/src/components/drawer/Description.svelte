<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDrawerVariants } from './context'

  interface Props extends Drawer.DescriptionProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.Description
  data-component="Drawer.Description"
  bind:ref
  class={cx(tw.slots.description(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.Description>
