<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTabsVariants } from './context'

  interface Props extends Tabs.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTabsVariants()
</script>

<Tabs.Content
  data-component="Tabs.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Tabs.Content>
