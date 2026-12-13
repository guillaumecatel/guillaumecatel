<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'

  interface Props extends ImageCropper.ContextProps {}

  let props: Props = $props()
</script>

<ImageCropper.Context {...props} />
