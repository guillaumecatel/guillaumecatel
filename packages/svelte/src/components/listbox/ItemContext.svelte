<script lang="ts">
  import { Listbox } from '@ark-ui/svelte/listbox'

  interface Props extends Listbox.ItemContextProps {}

  let props: Props = $props()
</script>

<Listbox.ItemContext {...props} />
