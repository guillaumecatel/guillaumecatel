<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  interface Props extends Drawer.StackProps {}

  let props: Props = $props()
</script>

<Drawer.Stack {...props} />
