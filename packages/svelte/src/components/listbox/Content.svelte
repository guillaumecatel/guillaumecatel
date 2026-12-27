<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useListboxVariants } from './context'

  interface Props extends Listbox.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useListboxVariants()
</script>

<Listbox.Content
  data-component="Listbox.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Listbox.Content>
