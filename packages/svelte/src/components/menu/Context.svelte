<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  interface Props extends Menu.ContextProps {}

  let props: Props = $props()
</script>

<Menu.Context {...props} />
