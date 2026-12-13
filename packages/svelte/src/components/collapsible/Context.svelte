<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'

  interface Props extends Collapsible.ContextProps {}

  let props: Props = $props()
</script>

<Collapsible.Context {...props} />
