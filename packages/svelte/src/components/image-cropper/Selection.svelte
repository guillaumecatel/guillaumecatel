<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useImageCropperVariants } from './context'

  interface Props extends ImageCropper.SelectionProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useImageCropperVariants()
</script>

<ImageCropper.Selection
  data-component="ImageCropper.Selection"
  bind:ref
  class={cx(tw.slots.selection(), className)}
  {...props}
>
  {@render children?.()}
</ImageCropper.Selection>
