<script lang="ts">
  import { QrCode } from '@ark-ui/svelte/qr-code'
  import { cx } from 'tailwind-variants/utils'

  import { setQrCodeVariants } from './context'
  import { styles } from './styles'

  interface Props extends QrCode.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
