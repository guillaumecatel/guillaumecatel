<script lang="ts">
  import { QrCode } from '@ark-ui/svelte/qr-code'

  import { qrCode } from '@guillaumecatel/recipes/components/qr-code'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setQrCodeVariants } from './context'

  interface Props extends QrCode.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = qrCode()

  setQrCodeVariants({ slots })
</script>

<QrCode.Root
  data-component="QrCode.Root"
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</QrCode.Root>
