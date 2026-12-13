<script lang="ts">
  import { Toast } from '@ark-ui/svelte/toast'

  interface Props extends Toast.ContextProps {}

  let props: Props = $props()
</script>

<Toast.Context {...props} />
