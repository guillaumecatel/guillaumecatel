<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'
  import { cx } from 'tailwind-variants/utils'

  import { setCollapsibleVariants } from './context'
  import { styles } from './styles'

  interface Props extends Collapsible.RootProps {}

  let {
    ref = $bindable(null),
    open = $bindable(),
    children,
    class: className,
    collapsedWidth,
    ...props
  }: Props = $props()

  // A collapsed width animates the width, otherwise the height.
  const slots = $derived(styles({ axis: collapsedWidth ? 'x' : 'y' }))

  setCollapsibleVariants({
    get slots() {
      return slots
    },
  })
</script>

<Collapsible.Root
  data-component="Collapsible.Root"
  bind:ref
  bind:open
  class={cx(slots.root(), className)}
  {collapsedWidth}
  {...props}
>
  {@render children?.()}
</Collapsible.Root>
