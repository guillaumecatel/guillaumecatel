<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends Drawer.IndentBackgroundProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  // Drawer.IndentBackground is rendered outside of Drawer.Root, so it sits outside
  // the styles context and resolves its own slots.
  const slots = styles()
</script>

<Drawer.IndentBackground
  data-component="Drawer.IndentBackground"
  bind:ref
  class={cx(slots.indentBackground(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.IndentBackground>
