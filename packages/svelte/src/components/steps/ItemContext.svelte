<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  interface Props extends Steps.ItemContextProps {}

  let props: Props = $props()
</script>

<Steps.ItemContext {...props} />
