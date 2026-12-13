<script lang="ts">
  import { QrCode } from '@ark-ui/svelte/qr-code'
  import { cx } from 'tailwind-variants/utils'

  import { setQrCodeVariants } from './context'
  import { styles } from './styles'

  interface Props extends QrCode.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
