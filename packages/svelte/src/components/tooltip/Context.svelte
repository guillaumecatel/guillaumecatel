<script lang="ts">
  import { Tooltip } from '@ark-ui/svelte/tooltip'

  interface Props extends Tooltip.ContextProps {}

  let props: Props = $props()
</script>

<Tooltip.Context {...props} />
