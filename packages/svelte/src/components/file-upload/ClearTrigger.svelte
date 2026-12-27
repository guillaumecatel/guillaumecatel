<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useFileUploadVariants } from './context'

  interface Props extends FileUpload.ClearTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useFileUploadVariants()
</script>

<FileUpload.ClearTrigger
  data-component="FileUpload.ClearTrigger"
  bind:ref
  class={cx(tw.slots.clearTrigger(), className)}
  {...props}
>
  {@render children?.()}
</FileUpload.ClearTrigger>
