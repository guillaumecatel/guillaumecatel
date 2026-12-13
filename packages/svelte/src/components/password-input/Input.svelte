<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'
  import { cx } from 'tailwind-variants/utils'

  import { usePasswordInputVariants } from './context'

  interface Props extends Omit<PasswordInput.InputProps, 'children'> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    ...props
  }: Props = $props()

  const tw = usePasswordInputVariants()
</script>

<PasswordInput.Input
  data-component="PasswordInput.Input"
  bind:ref
  bind:value
  class={cx(tw.slots.input(), className)}
  {...props}
/>
