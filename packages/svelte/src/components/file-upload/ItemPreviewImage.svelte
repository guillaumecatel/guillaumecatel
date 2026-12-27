<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFileUploadVariants } from './context'

  interface Props extends Omit<FileUpload.ItemPreviewImageProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useFileUploadVariants()
</script>

<FileUpload.ItemPreviewImage
  data-component="FileUpload.ItemPreviewImage"
  bind:ref
  class={cx(tw.slots.itemPreviewImage(), className)}
  {...props}
/>
