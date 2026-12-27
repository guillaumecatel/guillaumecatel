<script lang="ts">
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'

  import { toggleGroup } from '@guillaumecatel/recipes/components/toggle-group'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setToggleGroupVariants } from './context'

  interface Props
    extends ToggleGroup.RootProps,
      VariantProps<typeof toggleGroup> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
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

<ToggleGroup.Root
  data-component="ToggleGroup.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</ToggleGroup.Root>
