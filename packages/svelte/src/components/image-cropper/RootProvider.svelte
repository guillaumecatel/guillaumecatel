<script lang="ts">
  import { ImageCropper } from '@ark-ui/svelte/image-cropper'
  import { cx } from 'tailwind-variants/utils'

  import { setImageCropperVariants } from './context'
  import { styles } from './styles'

  interface Props extends ImageCropper.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
