<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useEditableVariants } from './context'

  interface Props extends Editable.PreviewProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useEditableVariants()
</script>

<Editable.Preview
  data-component="Editable.Preview"
  bind:ref
  class={cx(tw.slots.preview(), className)}
  {...props}
/>
