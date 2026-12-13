<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'
  import type { VariantProps } from 'tailwind-variants/lite'

  import { setDialogVariants } from './context'
  import { styles } from './styles'

  interface Props extends Dialog.RootProps, VariantProps<typeof styles> {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    children,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setDialogVariants({
    get slots() {
      return slots
    },
  })
</script>

<Dialog.Root
  bind:open
  bind:triggerValue
  {...props}
>
  {@render children?.()}
</Dialog.Root>
