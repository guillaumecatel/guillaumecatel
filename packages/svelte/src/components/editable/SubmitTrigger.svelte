<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import { cx } from 'tailwind-variants/utils'

  import { useEditableVariants } from './context'

  interface Props extends Editable.SubmitTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useEditableVariants()
</script>

<Editable.SubmitTrigger
  data-component="Editable.SubmitTrigger"
  bind:ref
  class={cx(tw.slots.submitTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Editable.SubmitTrigger>
