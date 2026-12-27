<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useImageCropperVariants } from './context'

  interface Props extends ImageCropper.ViewportProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useImageCropperVariants()
</script>

<ImageCropper.Viewport
  data-component="ImageCropper.Viewport"
  bind:ref
  class={cx(tw.slots.viewport(), className)}
  {...props}
>
  {@render children?.()}
</ImageCropper.Viewport>
