<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'

  import { toc } from '@guillaumecatel/recipes/components/toc'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setTocVariants } from './context'

  interface Props extends Toc.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = toc()

  setTocVariants({ slots })
</script>

<Toc.RootProvider
  data-component="Toc.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Toc.RootProvider>
