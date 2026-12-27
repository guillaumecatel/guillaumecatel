<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { fileUpload } from '@guillaumecatel/recipes/components/file-upload'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setFileUploadVariants } from './context'

  interface Props extends FileUpload.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = fileUpload()

  setFileUploadVariants({ slots })
</script>

<FileUpload.RootProvider
  data-component="FileUpload.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</FileUpload.RootProvider>
