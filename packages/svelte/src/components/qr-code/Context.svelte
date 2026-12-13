<script lang="ts">
  import { QrCode } from '@ark-ui/svelte/qr-code'

  interface Props extends QrCode.ContextProps {}

  let props: Props = $props()
</script>

<QrCode.Context {...props} />
