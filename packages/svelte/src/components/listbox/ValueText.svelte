<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useListboxVariants } from './context'

  interface Props extends Listbox.ValueTextProps {}

  let { class: className, ...props }: Props = $props()

  const tw = useListboxVariants()
</script>

<Listbox.ValueText
  data-component="Listbox.ValueText"
  class={cx(tw.slots.valueText(), className)}
  {...props}
/>
