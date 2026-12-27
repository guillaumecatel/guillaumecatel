<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTabsVariants } from './context'

  interface Props extends Tabs.ListProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTabsVariants()
</script>

<Tabs.List
  data-component="Tabs.List"
  bind:ref
  class={cx(tw.slots.list(), className)}
  {...props}
>
  {@render children?.()}
</Tabs.List>
