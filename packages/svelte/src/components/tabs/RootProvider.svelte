<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'

  import { tabs } from '@guillaumecatel/recipes/components/tabs'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setTabsVariants } from './context'

  interface Props extends Tabs.RootProviderProps, VariantProps<typeof tabs> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(tabs({ size }))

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
