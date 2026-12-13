<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setPasswordInputVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends PasswordInput.RootProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    visible = $bindable(),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setPasswordInputVariants({
    get slots() {
      return slots
    },
  })
</script>

<PasswordInput.Root
  data-component="PasswordInput.Root"
  bind:ref
  bind:visible
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</PasswordInput.Root>
