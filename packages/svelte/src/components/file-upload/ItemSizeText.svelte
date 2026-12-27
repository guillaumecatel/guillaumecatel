<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFileUploadVariants } from './context'

  interface Props extends FileUpload.ItemSizeTextProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useFileUploadVariants()
</script>

<FileUpload.ItemSizeText
  data-component="FileUpload.ItemSizeText"
  bind:ref
  class={cx(tw.slots.itemSizeText(), className)}
  {...props}
/>
