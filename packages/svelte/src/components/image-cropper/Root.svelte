<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'
  import { cx } from 'tailwind-variants/utils'

  import { setImageCropperVariants } from './context'
  import { styles } from './styles'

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

  const slots = styles()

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
