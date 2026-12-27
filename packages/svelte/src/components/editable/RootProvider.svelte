<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'

  import { editable } from '@guillaumecatel/recipes/components/editable'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setEditableVariants } from './context'

  interface Props
    extends Editable.RootProviderProps,
      VariantProps<typeof editable> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(editable({ size }))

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
