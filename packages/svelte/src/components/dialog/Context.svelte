<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  interface Props extends Dialog.ContextProps {}

  let props: Props = $props()
</script>

<Dialog.Context {...props} />
