<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'

  interface Props extends Editable.ContextProps {}

  let props: Props = $props()
</script>

<Editable.Context {...props} />
