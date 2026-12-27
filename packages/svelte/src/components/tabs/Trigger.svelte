<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTabsVariants } from './context'

  interface Props extends Tabs.TriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTabsVariants()
</script>

<Tabs.Trigger
  data-component="Tabs.Trigger"
  bind:ref
  class={cx(tw.slots.trigger(), className)}
  {...props}
>
  {@render children?.()}
</Tabs.Trigger>
