<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'
  import { cx } from 'tailwind-variants/utils'

  import { setFileUploadVariants } from './context'
  import { styles } from './styles'

  interface Props extends FileUpload.RootProps {}

  let {
    ref = $bindable(null),
    acceptedFiles = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
