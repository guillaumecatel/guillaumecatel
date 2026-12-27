<script lang="ts">
  import { Splitter } from '@ark-ui/svelte/splitter'

  import { splitter } from '@guillaumecatel/recipes/components/splitter'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setSplitterVariants } from './context'

  interface Props extends Splitter.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = splitter()

  setSplitterVariants({ slots })
</script>

<Splitter.RootProvider
  data-component="Splitter.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Splitter.RootProvider>
