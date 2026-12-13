<script lang="ts">
  import { FileUpload } from '@ark-ui/svelte/file-upload'

  interface Props extends FileUpload.ContextProps {}

  let props: Props = $props()
</script>

<FileUpload.Context {...props} />
