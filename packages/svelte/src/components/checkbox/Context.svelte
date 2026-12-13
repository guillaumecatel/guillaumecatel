<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'

  interface Props extends Checkbox.ContextProps {}

  let props: Props = $props()
</script>

<Checkbox.Context {...props} />
