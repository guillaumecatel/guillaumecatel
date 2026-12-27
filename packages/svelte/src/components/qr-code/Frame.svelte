<script lang="ts">
  import { QrCode } from '@ark-ui/svelte/qr-code'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useQrCodeVariants } from './context'

  interface Props extends QrCode.FrameProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useQrCodeVariants()
</script>

<QrCode.Frame
  data-component="QrCode.Frame"
  bind:ref
  class={cx(tw.slots.frame(), className)}
  {...props}
>
  {@render children?.()}
</QrCode.Frame>
