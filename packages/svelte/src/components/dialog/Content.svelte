<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDialogVariants } from './context'

  interface Props extends Dialog.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDialogVariants()
</script>

<Dialog.Content
  data-component="Dialog.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Dialog.Content>
