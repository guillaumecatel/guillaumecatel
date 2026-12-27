<script lang="ts">
  import { QrCode } from '@ark-ui/svelte/qr-code'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useQrCodeVariants } from './context'

  interface Props extends QrCode.DownloadTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useQrCodeVariants()
</script>

<QrCode.DownloadTrigger
  data-component="QrCode.DownloadTrigger"
  bind:ref
  class={cx(tw.slots.downloadTrigger(), className)}
  {...props}
>
  {@render children?.()}
</QrCode.DownloadTrigger>
