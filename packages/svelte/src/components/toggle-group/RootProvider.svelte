<script lang="ts">
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setToggleGroupVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends ToggleGroup.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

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
