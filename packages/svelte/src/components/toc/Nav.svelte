<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTocVariants } from './context'

  interface Props extends Toc.NavProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTocVariants()
</script>

<Toc.Nav
  data-component="Toc.Nav"
  bind:ref
  class={cx(tw.slots.nav(), className)}
  {...props}
>
  {@render children?.()}
</Toc.Nav>
