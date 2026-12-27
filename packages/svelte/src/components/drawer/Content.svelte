<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDrawerVariants } from './context'

  interface Props extends Drawer.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.Content
  data-component="Drawer.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.Content>
