<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'

  import { collapsible } from '@guillaumecatel/recipes/components/collapsible'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setCollapsibleVariants } from './context'

  interface Props extends Collapsible.RootProviderProps {}

  let {
    ref = $bindable(null),
    value,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = collapsible()

  setCollapsibleVariants({ slots })
</script>

<Collapsible.RootProvider
  data-component="Collapsible.RootProvider"
  bind:ref
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Collapsible.RootProvider>
