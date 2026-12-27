<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFileUploadVariants } from './context'

  interface Props extends FileUpload.ItemPreviewProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFileUploadVariants()
</script>

<FileUpload.ItemPreview
  data-component="FileUpload.ItemPreview"
  bind:ref
  class={cx(tw.slots.itemPreview(), className)}
  {...props}
>
  {@render children?.()}
</FileUpload.ItemPreview>
