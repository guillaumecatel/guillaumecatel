<script lang="ts">
  import { Switch } from '@ark-ui/svelte/switch'

  import { switchRecipe } from '@guillaumecatel/recipes/components/switch'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setSwitchVariants } from './context'

  interface Props
    extends Switch.RootProviderProps,
      VariantProps<typeof switchRecipe> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(switchRecipe({ size }))

  setSwitchVariants({
    get slots() {
      return slots
    },
  })
</script>

<Switch.RootProvider
  data-component="Switch.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Switch.RootProvider>
