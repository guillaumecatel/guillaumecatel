<script lang="ts">
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'

  import { toggleGroup } from '@guillaumecatel/recipes/components/toggle-group'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setToggleGroupVariants } from './context'

  interface Props
    extends ToggleGroup.RootProviderProps,
      VariantProps<typeof toggleGroup> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(toggleGroup({ size }))

  setToggleGroupVariants({
    get slots() {
      return slots
    },
  })
</script>

<ToggleGroup.RootProvider
  data-component="ToggleGroup.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</ToggleGroup.RootProvider>
