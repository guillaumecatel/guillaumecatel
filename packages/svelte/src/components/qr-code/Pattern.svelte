<script lang="ts">
  import { QrCode } from '@ark-ui/svelte/qr-code'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useQrCodeVariants } from './context'

  interface Props extends QrCode.PatternProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useQrCodeVariants()
</script>

<QrCode.Pattern
  data-component="QrCode.Pattern"
  bind:ref
  class={cx(tw.slots.pattern(), className)}
  {...props}
>
  {@render children?.()}
</QrCode.Pattern>
