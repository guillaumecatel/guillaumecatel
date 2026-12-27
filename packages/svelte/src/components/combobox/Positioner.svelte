<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'
  import type { ComponentProps } from 'svelte'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useComboboxVariants } from './context'

  interface Props extends ComponentProps<typeof Combobox.Positioner> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.Positioner
  data-component="Combobox.Positioner"
  bind:ref
  class={cx(tw.slots.positioner(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.Positioner>
