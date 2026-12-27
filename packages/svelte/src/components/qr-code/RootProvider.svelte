<script lang="ts">
  import { QrCode } from '@ark-ui/svelte/qr-code'

  import { qrCode } from '@guillaumecatel/recipes/components/qr-code'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setQrCodeVariants } from './context'

  interface Props extends QrCode.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = qrCode()

  setQrCodeVariants({ slots })
</script>

<QrCode.RootProvider
  data-component="QrCode.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</QrCode.RootProvider>
