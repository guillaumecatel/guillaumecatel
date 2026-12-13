<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'
  import type { VariantProps } from 'tailwind-variants/lite'

  import { setDrawerVariants } from './context'
  import { styles } from './styles'

  interface Props extends Drawer.RootProps, VariantProps<typeof styles> {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    snapPoint = $bindable(),
    children,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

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
