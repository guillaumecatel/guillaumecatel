<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.Content
  data-component="Combobox.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.Content>
