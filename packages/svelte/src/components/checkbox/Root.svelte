<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setCheckboxVariants } from './context'
  import { styles } from './styles'

  interface Props extends Checkbox.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    checked = $bindable(),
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

<Checkbox.Root
  data-component="Checkbox.Root"
  bind:ref
  bind:checked
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Root>
