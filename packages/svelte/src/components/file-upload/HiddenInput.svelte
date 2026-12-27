<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFileUploadVariants } from './context'

  interface Props extends Omit<FileUpload.HiddenInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useFileUploadVariants()
</script>

<FileUpload.HiddenInput
  data-component="FileUpload.HiddenInput"
  bind:ref
  class={cx(tw.slots.hiddenInput(), className)}
  {...props}
/>
