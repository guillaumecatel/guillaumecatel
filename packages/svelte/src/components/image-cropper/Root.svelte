<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'

  import { imageCropper } from '@guillaumecatel/recipes/components/image-cropper'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setImageCropperVariants } from './context'

  interface Props extends ImageCropper.RootProps {}

  let {
    ref = $bindable(null),
    zoom = $bindable(),
    rotation = $bindable(),
    flip = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = imageCropper()

  setImageCropperVariants({ slots })
</script>

<ImageCropper.Root
  data-component="ImageCropper.Root"
  bind:ref
  bind:zoom
  bind:rotation
  bind:flip
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</ImageCropper.Root>
