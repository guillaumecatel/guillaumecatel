<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCollapsibleVariants } from './context'

  interface Props extends Collapsible.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCollapsibleVariants()
</script>

<Collapsible.Content
  data-component="Collapsible.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Collapsible.Content>
