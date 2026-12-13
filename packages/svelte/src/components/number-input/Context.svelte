<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'

  interface Props extends NumberInput.ContextProps {}

  let props: Props = $props()
</script>

<NumberInput.Context {...props} />
