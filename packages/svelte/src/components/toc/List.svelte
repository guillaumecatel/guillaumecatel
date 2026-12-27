<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTocVariants } from './context'

  interface Props extends Toc.ListProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTocVariants()
</script>

<Toc.List
  data-component="Toc.List"
  bind:ref
  class={cx(tw.slots.list(), className)}
  {...props}
>
  {@render children?.()}
</Toc.List>
