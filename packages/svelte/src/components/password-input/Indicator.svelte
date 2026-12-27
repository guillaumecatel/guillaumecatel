<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { usePasswordInputVariants } from './context'

  interface Props extends PasswordInput.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = usePasswordInputVariants()
</script>

<PasswordInput.Indicator
  data-component="PasswordInput.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</PasswordInput.Indicator>
