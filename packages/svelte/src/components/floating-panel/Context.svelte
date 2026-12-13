<script lang="ts">
  import { FloatingPanel } from '@ark-ui/svelte/floating-panel'

  interface Props extends FloatingPanel.ContextProps {}

  let props: Props = $props()
</script>

<FloatingPanel.Context {...props} />
