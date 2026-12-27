<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { drawer } from '@guillaumecatel/recipes/components/drawer'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends Drawer.IndentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  // Drawer.Indent is rendered outside of Drawer.Root, so it sits outside
  // the styles context and resolves its own slots.
  const slots = drawer()
</script>

<Drawer.Indent
  data-component="Drawer.Indent"
  bind:ref
  class={cx(slots.indent(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.Indent>
