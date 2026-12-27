<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePasswordInputVariants } from './context'

  interface Props extends PasswordInput.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePasswordInputVariants()
</script>

<PasswordInput.Label
  data-component="PasswordInput.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</PasswordInput.Label>
