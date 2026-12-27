<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'

  import { passwordInput } from '@guillaumecatel/recipes/components/password-input'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setPasswordInputVariants } from './context'

  interface Props
    extends PasswordInput.RootProps,
      VariantProps<typeof passwordInput> {}

  let {
    ref = $bindable(null),
    visible = $bindable(),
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

<PasswordInput.Root
  data-component="PasswordInput.Root"
  bind:ref
  bind:visible
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</PasswordInput.Root>
