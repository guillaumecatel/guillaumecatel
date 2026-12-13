<script lang="ts">
  import { Switch } from '@ark-ui/svelte/switch'
  import { cx } from 'tailwind-variants/utils'

  import { useSwitchVariants } from './context'

  interface Props extends Switch.LabelProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSwitchVariants()
</script>

<Switch.Label
  data-component="Switch.Label"
  bind:ref
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</Switch.Label>
