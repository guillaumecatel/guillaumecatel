<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'

  import { editable } from '@guillaumecatel/recipes/components/editable'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setEditableVariants } from './context'

  interface Props extends Editable.RootProps, VariantProps<typeof editable> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    edit = $bindable(),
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

<Editable.Root
  data-component="Editable.Root"
  bind:ref
  bind:value
  bind:edit
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Editable.Root>
