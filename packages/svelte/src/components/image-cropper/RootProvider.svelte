<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'

  import { imageCropper } from '@guillaumecatel/recipes/components/image-cropper'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setImageCropperVariants } from './context'

  interface Props extends ImageCropper.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = imageCropper()

  setImageCropperVariants({ slots })
</script>

<ImageCropper.RootProvider
  data-component="ImageCropper.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</ImageCropper.RootProvider>
