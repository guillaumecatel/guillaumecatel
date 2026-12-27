<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTocVariants } from './context'

  interface Props extends Toc.TitleProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTocVariants()
</script>

<Toc.Title
  data-component="Toc.Title"
  bind:ref
  class={cx(tw.slots.title(), className)}
  {...props}
>
  {@render children?.()}
</Toc.Title>
