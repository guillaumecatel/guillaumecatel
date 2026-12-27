<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { drawer } from '@guillaumecatel/recipes/components/drawer'
  import type { VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setDrawerVariants } from './context'

  interface Props extends Drawer.RootProps, VariantProps<typeof drawer> {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    snapPoint = $bindable(),
    children,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(drawer({ size }))

  setDrawerVariants({
    get slots() {
      return slots
    },
  })
</script>

<Drawer.Root
  bind:open
  bind:triggerValue
  bind:snapPoint
  {...props}
>
  {@render children?.()}
</Drawer.Root>
