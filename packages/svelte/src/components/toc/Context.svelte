<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'

  interface Props extends Toc.ContextProps {}

  let props: Props = $props()
</script>

<Toc.Context {...props} />
