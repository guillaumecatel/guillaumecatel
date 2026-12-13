<script lang="ts">
  import { Toggle } from '@ark-ui/svelte/toggle'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setToggleVariants } from './context'
  import { styles } from './styles'

  interface Props extends Toggle.RootProps, VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    pressed = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setToggleVariants({
    get slots() {
      return slots
    },
  })
</script>

<Toggle.Root
  data-component="Toggle.Root"
  bind:ref
  bind:pressed
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Toggle.Root>
