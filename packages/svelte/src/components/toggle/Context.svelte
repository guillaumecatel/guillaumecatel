<script lang="ts">
  import { Toggle } from '@ark-ui/svelte/toggle'

  interface Props extends Toggle.ContextProps {}

  let props: Props = $props()
</script>

<Toggle.Context {...props} />
