<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { drawer } from '@guillaumecatel/recipes/components/drawer'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends Drawer.IndentBackgroundProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  // Drawer.IndentBackground is rendered outside of Drawer.Root, so it sits outside
  // the styles context and resolves its own slots.
  const slots = drawer()
</script>

<Drawer.IndentBackground
  data-component="Drawer.IndentBackground"
  bind:ref
  class={cx(slots.indentBackground(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.IndentBackground>
