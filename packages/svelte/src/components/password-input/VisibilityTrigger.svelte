<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'
  import { cx } from 'tailwind-variants/utils'

  import { usePasswordInputVariants } from './context'

  interface Props extends PasswordInput.VisibilityTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePasswordInputVariants()
</script>

<PasswordInput.VisibilityTrigger
  data-component="PasswordInput.VisibilityTrigger"
  bind:ref
  class={cx(tw.slots.visibilityTrigger(), className)}
  {...props}
>
  {@render children?.()}
</PasswordInput.VisibilityTrigger>
