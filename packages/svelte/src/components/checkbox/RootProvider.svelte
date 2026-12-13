<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setCheckboxVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Checkbox.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    value,
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setCheckboxVariants({
    get slots() {
      return slots
    },
  })
</script>

<Checkbox.RootProvider
  data-component="Checkbox.RootProvider"
  bind:ref
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.RootProvider>
