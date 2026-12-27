<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'

  import { toc } from '@guillaumecatel/recipes/components/toc'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setTocVariants } from './context'

  interface Props extends Toc.RootProps {}

  let {
    ref = $bindable(null),
    activeIds = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = toc()

  setTocVariants({ slots })
</script>

<Toc.Root
  data-component="Toc.Root"
  bind:ref
  bind:activeIds
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Toc.Root>
