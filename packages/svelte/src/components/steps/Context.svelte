<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  interface Props extends Steps.ContextProps {}

  let props: Props = $props()
</script>

<Steps.Context {...props} />
