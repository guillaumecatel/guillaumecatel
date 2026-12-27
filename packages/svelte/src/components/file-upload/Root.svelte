<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { fileUpload } from '@guillaumecatel/recipes/components/file-upload'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setFileUploadVariants } from './context'

  interface Props extends FileUpload.RootProps {}

  let {
    ref = $bindable(null),
    acceptedFiles = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = fileUpload()

  setFileUploadVariants({ slots })
</script>

<FileUpload.Root
  data-component="FileUpload.Root"
  bind:ref
  bind:acceptedFiles
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</FileUpload.Root>
