<script lang="ts">
  import { Switch } from '@ark-ui/svelte/switch'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSwitchVariants } from './context'

  interface Props extends Switch.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSwitchVariants()
</script>

<Switch.Control
  data-component="Switch.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</Switch.Control>
