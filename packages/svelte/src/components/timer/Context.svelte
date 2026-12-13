<script lang="ts">
  import { Timer } from '@ark-ui/svelte/timer'

  interface Props extends Timer.ContextProps {}

  let props: Props = $props()
</script>

<Timer.Context {...props} />
