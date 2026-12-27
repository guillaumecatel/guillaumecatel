<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  import { dialog } from '@guillaumecatel/recipes/components/dialog'
  import type { VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setDialogVariants } from './context'

  interface Props
    extends Dialog.RootProviderProps,
      VariantProps<typeof dialog> {}

  let { children, size, ...props }: Props = $props()

  const slots = $derived(dialog({ size }))

  setDialogVariants({
    get slots() {
      return slots
    },
  })
</script>

<Dialog.RootProvider {...props}> {@render children?.()} </Dialog.RootProvider>
