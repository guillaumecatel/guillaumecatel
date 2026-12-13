<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'
  import type { VariantProps } from 'tailwind-variants/lite'

  import { setDialogVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Dialog.RootProviderProps,
      VariantProps<typeof styles> {}

  let { children, size, ...props }: Props = $props()

  const slots = $derived(styles({ size }))

  setDialogVariants({
    get slots() {
      return slots
    },
  })
</script>

<Dialog.RootProvider {...props}> {@render children?.()} </Dialog.RootProvider>
