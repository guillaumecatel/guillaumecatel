<script lang="ts">
  import { QrCode } from '@ark-ui/svelte/qr-code'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useQrCodeVariants } from './context'

  interface Props extends QrCode.OverlayProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useQrCodeVariants()
</script>

<QrCode.Overlay
  data-component="QrCode.Overlay"
  bind:ref
  class={cx(tw.slots.overlay(), className)}
  {...props}
>
  {@render children?.()}
</QrCode.Overlay>
