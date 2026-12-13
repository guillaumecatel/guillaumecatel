<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'

  interface Props extends Accordion.ItemContextProps {}

  let props: Props = $props()
</script>

<Accordion.ItemContext {...props} />
