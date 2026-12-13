<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setPasswordInputVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends PasswordInput.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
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

<PasswordInput.RootProvider
  data-component="PasswordInput.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</PasswordInput.RootProvider>
