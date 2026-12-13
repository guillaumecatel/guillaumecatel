<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'
  import type { VariantProps } from 'tailwind-variants/lite'

  import { setDrawerVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Drawer.RootProviderProps,
      VariantProps<typeof styles> {}

  let { children, size, ...props }: Props = $props()

  const slots = $derived(styles({ size }))

  setDrawerVariants({
    get slots() {
      return slots
    },
  })
</script>

<Drawer.RootProvider {...props}> {@render children?.()} </Drawer.RootProvider>
