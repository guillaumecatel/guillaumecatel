<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTocVariants } from './context'

  interface Props extends Toc.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    tabindex = 0,
    ...props
  }: Props = $props()

  const tw = useTocVariants()

  // The content scrolls: it must be reachable with the keyboard.
</script>

<Toc.Content
  data-component="Toc.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {tabindex}
  {...props}
>
  {@render children?.()}
</Toc.Content>
