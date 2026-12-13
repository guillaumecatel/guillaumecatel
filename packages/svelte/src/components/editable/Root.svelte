<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setEditableVariants } from './context'
  import { styles } from './styles'

  interface Props extends Editable.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    edit = $bindable(),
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
