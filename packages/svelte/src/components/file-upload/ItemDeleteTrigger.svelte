<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFileUploadVariants } from './context'

  interface Props extends FileUpload.ItemDeleteTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFileUploadVariants()
</script>

<FileUpload.ItemDeleteTrigger
  data-component="FileUpload.ItemDeleteTrigger"
  bind:ref
  class={cx(tw.slots.itemDeleteTrigger(), className)}
  {...props}
>
  {@render children?.()}
</FileUpload.ItemDeleteTrigger>
