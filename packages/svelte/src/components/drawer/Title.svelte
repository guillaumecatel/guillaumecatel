<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDrawerVariants } from './context'

  interface Props extends Drawer.TitleProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.Title
  data-component="Drawer.Title"
  bind:ref
  class={cx(tw.slots.title(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.Title>
