<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'

  interface Props extends NavigationMenu.ContextProps {}

  let props: Props = $props()
</script>

<NavigationMenu.Context {...props} />
