<script lang="ts">
  import { Toggle } from '@ark-ui/svelte/toggle'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useToggleVariants } from './context'

  interface Props extends Toggle.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useToggleVariants()
</script>

<Toggle.Indicator
  data-component="Toggle.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Toggle.Indicator>
