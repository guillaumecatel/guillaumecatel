<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setTabsVariants } from './context'
  import { styles } from './styles'

  interface Props extends Tabs.RootProviderProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setTabsVariants({
    get slots() {
      return slots
    },
  })
</script>

<Tabs.RootProvider
  data-component="Tabs.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Tabs.RootProvider>
