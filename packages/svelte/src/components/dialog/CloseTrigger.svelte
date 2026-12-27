<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDialogVariants } from './context'

  interface Props extends Dialog.CloseTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDialogVariants()
</script>

<Dialog.CloseTrigger
  data-component="Dialog.CloseTrigger"
  bind:ref
  class={cx(tw.slots.closeTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Dialog.CloseTrigger>
