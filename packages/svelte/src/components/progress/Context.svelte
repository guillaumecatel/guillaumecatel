<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'

  interface Props extends Progress.ContextProps {}

  let props: Props = $props()
</script>

<Progress.Context {...props} />
