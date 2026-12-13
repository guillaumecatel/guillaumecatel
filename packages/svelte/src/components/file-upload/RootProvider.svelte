<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'
  import { cx } from 'tailwind-variants/utils'

  import { setFileUploadVariants } from './context'
  import { styles } from './styles'

  interface Props extends FileUpload.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
