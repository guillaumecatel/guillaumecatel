<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'

  import { collapsible } from '@guillaumecatel/recipes/components/collapsible'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setCollapsibleVariants } from './context'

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
  const slots = $derived(collapsible({ axis: collapsedWidth ? 'x' : 'y' }))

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
