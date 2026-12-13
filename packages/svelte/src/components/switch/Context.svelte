<script lang="ts">
  import { Switch } from '@ark-ui/svelte/switch'

  interface Props extends Switch.ContextProps {}

  let props: Props = $props()
</script>

<Switch.Context {...props} />
