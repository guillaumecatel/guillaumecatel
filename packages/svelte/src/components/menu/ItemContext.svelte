<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'

  interface Props extends Menu.ItemContextProps {}

  let props: Props = $props()
</script>

<Menu.ItemContext {...props} />
