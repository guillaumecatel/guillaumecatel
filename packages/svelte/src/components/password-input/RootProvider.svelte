<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'

  import { passwordInput } from '@guillaumecatel/recipes/components/password-input'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setPasswordInputVariants } from './context'

  interface Props
    extends PasswordInput.RootProviderProps,
      VariantProps<typeof passwordInput> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(passwordInput({ size }))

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
