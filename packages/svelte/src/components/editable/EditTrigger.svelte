<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useEditableVariants } from './context'

  interface Props extends Editable.EditTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useEditableVariants()
</script>

<Editable.EditTrigger
  data-component="Editable.EditTrigger"
  bind:ref
  class={cx(tw.slots.editTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Editable.EditTrigger>
