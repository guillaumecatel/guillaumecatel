<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'

  interface Props extends Tabs.ContextProps {}

  let props: Props = $props()
</script>

<Tabs.Context {...props} />
