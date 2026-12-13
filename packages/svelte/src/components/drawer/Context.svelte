<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  interface Props extends Drawer.ContextProps {}

  let props: Props = $props()
</script>

<Drawer.Context {...props} />
