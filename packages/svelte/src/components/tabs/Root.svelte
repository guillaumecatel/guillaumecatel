<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'

  import { tabs } from '@guillaumecatel/recipes/components/tabs'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setTabsVariants } from './context'

  interface Props extends Tabs.RootProps, VariantProps<typeof tabs> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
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

<Tabs.Root
  data-component="Tabs.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Tabs.Root>
