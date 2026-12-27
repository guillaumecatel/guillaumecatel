<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useImageCropperVariants } from './context'

  interface Props extends ImageCropper.GridProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useImageCropperVariants()
</script>

<ImageCropper.Grid
  data-component="ImageCropper.Grid"
  bind:ref
  class={cx(tw.slots.grid(), className)}
  {...props}
>
  {@render children?.()}
</ImageCropper.Grid>
