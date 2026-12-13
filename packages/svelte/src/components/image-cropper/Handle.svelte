<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'
  import { cx } from 'tailwind-variants/utils'

  import { useImageCropperVariants } from './context'

  interface Props extends ImageCropper.HandleProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useImageCropperVariants()
</script>

<ImageCropper.Handle
  data-component="ImageCropper.Handle"
  bind:ref
  class={cx(tw.slots.handle(), className)}
  {...props}
>
  {@render children?.()}
</ImageCropper.Handle>
