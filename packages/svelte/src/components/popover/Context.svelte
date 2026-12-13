<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'

  interface Props extends Popover.ContextProps {}

  let props: Props = $props()
</script>

<Popover.Context {...props} />
