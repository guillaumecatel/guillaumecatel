<script lang="ts">
  import { Switch } from '@ark-ui/svelte/switch'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setSwitchVariants } from './context'
  import { styles } from './styles'

  interface Props extends Switch.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    checked = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setSwitchVariants({
    get slots() {
      return slots
    },
  })
</script>

<Switch.Root
  data-component="Switch.Root"
  bind:ref
  bind:checked
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Switch.Root>
