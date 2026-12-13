<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'

  interface Props extends Select.ItemContextProps {}

  let props: Props = $props()
</script>

<Select.ItemContext {...props} />
