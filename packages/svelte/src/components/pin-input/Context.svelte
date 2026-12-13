<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'

  interface Props extends PinInput.ContextProps {}

  let props: Props = $props()
</script>

<PinInput.Context {...props} />
