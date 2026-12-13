<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'

  interface Props extends Accordion.ContextProps {}

  let props: Props = $props()
</script>

<Accordion.Context {...props} />
