<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'

  interface Props extends Tour.ContextProps {}

  let props: Props = $props()
</script>

<Tour.Context {...props} />
