<script lang="ts">
  import { Splitter } from '@ark-ui/svelte/splitter'

  interface Props extends Splitter.ContextProps {}

  let props: Props = $props()
</script>

<Splitter.Context {...props} />
