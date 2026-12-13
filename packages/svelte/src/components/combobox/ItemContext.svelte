<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'

  interface Props extends Combobox.ItemContextProps {}

  let props: Props = $props()
</script>

<Combobox.ItemContext {...props} />
