<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setEditableVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Editable.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setEditableVariants({
    get slots() {
      return slots
    },
  })
</script>

<Editable.RootProvider
  data-component="Editable.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Editable.RootProvider>
