<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { drawer } from '@guillaumecatel/recipes/components/drawer'
  import type { VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setDrawerVariants } from './context'

  interface Props
    extends Drawer.RootProviderProps,
      VariantProps<typeof drawer> {}

  let { children, size, ...props }: Props = $props()

  const slots = $derived(drawer({ size }))

  setDrawerVariants({
    get slots() {
      return slots
    },
  })
</script>

<Drawer.RootProvider {...props}> {@render children?.()} </Drawer.RootProvider>
