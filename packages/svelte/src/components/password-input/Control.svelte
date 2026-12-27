<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePasswordInputVariants } from './context'

  interface Props extends PasswordInput.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePasswordInputVariants()
</script>

<PasswordInput.Control
  data-component="PasswordInput.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</PasswordInput.Control>
