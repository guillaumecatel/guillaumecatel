<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFileUploadVariants } from './context'

  interface Props extends FileUpload.ItemNameProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useFileUploadVariants()
</script>

<FileUpload.ItemName
  data-component="FileUpload.ItemName"
  bind:ref
  class={cx(tw.slots.itemName(), className)}
  {...props}
/>
