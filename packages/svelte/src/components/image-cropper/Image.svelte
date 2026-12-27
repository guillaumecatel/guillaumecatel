<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useImageCropperVariants } from './context'

  interface Props extends Omit<ImageCropper.ImageProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useImageCropperVariants()
</script>

<ImageCropper.Image
  data-component="ImageCropper.Image"
  bind:ref
  class={cx(tw.slots.image(), className)}
  {...props}
/>
