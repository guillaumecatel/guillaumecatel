<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTabsVariants } from './context'

  interface Props extends Tabs.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTabsVariants()
</script>

<Tabs.Indicator
  data-component="Tabs.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Tabs.Indicator>
