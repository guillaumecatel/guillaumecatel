<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDialogVariants } from './context'

  interface Props extends Dialog.TriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDialogVariants()
</script>

<Dialog.Trigger
  data-component="Dialog.Trigger"
  bind:ref
  class={cx(tw.slots.trigger(), className)}
  {...props}
>
  {@render children?.()}
</Dialog.Trigger>
