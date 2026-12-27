<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFileUploadVariants } from './context'

  interface Props extends FileUpload.DropzoneProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFileUploadVariants()
</script>

<FileUpload.Dropzone
  data-component="FileUpload.Dropzone"
  bind:ref
  class={cx(tw.slots.dropzone(), className)}
  {...props}
>
  {@render children?.()}
</FileUpload.Dropzone>
